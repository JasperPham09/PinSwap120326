"use client"

import React, { useEffect, useState, useCallback } from "react"
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Image, Dimensions, Platform } from "react-native"
import { db } from "../services/firebaseConfigApp"
import { collection, getDocs, orderBy, query } from "@react-native-firebase/firestore"

interface LeaderboardUser {
  id: string
  rank: number
  name?: string
  title?: string
  points: number
  avatar?: string
}

const { width } = Dimensions.get("window")

const LeaderboardScreen: React.FC = () => {
  const [top3, setTop3] = useState<LeaderboardUser[]>([])
  const [others, setOthers] = useState<LeaderboardUser[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const getTitleFromPoints = (p: number): string => {
    if (p > 600) return "Tướng Quân Xanh"
    if (p > 350) return "Thủ Lĩnh Môi Trường"
    if (p > 200) return "Đội Trưởng Tái Chế"
    if (p > 125) return "Bình Nhí Thu Gom"
    if (p > 75) return "Tân Binh Xanh"
    return "Người Dùng Mới"
  }

  const fetchLeaderboard = useCallback(async () => {
    try {
      const usersCollection = collection(db, "users")
      // Truy vấn sắp xếp theo điểm giảm dần trực tiếp từ Firebase
      const usersQuery = query(usersCollection, orderBy("maxPoints", "desc"))
      const snapshot = await getDocs(usersQuery)

      // Chuyển đổi dữ liệu và gán Rank
      const allUsers = snapshot.docs.map((doc: { data: () => any; id: any }, index: number) => {
        const data = doc.data()
        const points = Number(data.maxPoints) || 0
        
        return {
          id: doc.id,
          rank: index + 1,
          name: data.name || "Ẩn danh",
          points: points,
          title: getTitleFromPoints(points),
          avatar: data.avatar || "", // Đổi từ avatarURL thành avatar
        } as LeaderboardUser
      })

      setTop3(allUsers.slice(0, 3))
      setOthers(allUsers.slice(3))
    } catch (err) {
      console.error("Lỗi khi tải bảng xếp hạng:", err)
    }
  }, [])

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await fetchLeaderboard()
      setLoading(false)
    }
    loadData()
  }, [fetchLeaderboard])

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchLeaderboard()
    setRefreshing(false)
  }

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#2e7d32" />
        <Text style={styles.loadingText}>Đang tải bảng xếp hạng...</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>BẢNG XẾP HẠNG</Text>
      </View>

      {/* Top 3 Podium */}
      <View style={styles.top3Podium}>
      {/* Hạng 2 */}
        {top3[1] && (
          <View style={[styles.podiumItem, styles.secondPlace]}>
            <View style={styles.badgeContainer}>
              <Text style={styles.rankLabel}>🥈</Text>
            </View>
            <Image 
              source={top3[1].avatar ? { uri: top3[1].avatar } : require("../assets/images/avt.png")} 
              style={styles.avatarImage} 
            />
            <Text style={styles.name} numberOfLines={1}>{top3[1].name}</Text>
            <Text style={styles.userTitle}>{top3[1].title}</Text>
            <Text style={styles.score}>{top3[1].points}</Text>
          </View>
        )}

      {/* Hạng 1 */}
        {top3[0] && (
          <View style={[styles.podiumItem, styles.firstPlace]}>
            <View style={styles.badgeContainer}>
              <Text style={styles.rankLabel}>🥇</Text>
            </View>
            <Image 
              source={top3[0].avatar ? { uri: top3[0].avatar } : require("../assets/images/avt.png")} 
              style={styles.avatarImage} 
            />
            <Text style={[styles.name, {fontSize: 14}]} numberOfLines={1}>{top3[0].name}</Text>
            <Text style={styles.userTitle}>{top3[0].title}</Text>
            <Text style={[styles.score, {fontSize: 16}]}>{top3[0].points}</Text>
          </View>
        )}

  {/* Hạng 3 */}
  {top3[2] && (
    <View style={[styles.podiumItem, styles.thirdPlace]}>
      <View style={styles.badgeContainer}>
        <Text style={styles.rankLabel}>🥉</Text>
      </View>
      <Image 
        source={top3[2].avatar ? { uri: top3[2].avatar } : require("../assets/images/avt.png")} 
        style={styles.avatarImage} 
      />
      <Text style={styles.name} numberOfLines={1}>{top3[2].name}</Text>
      <Text style={styles.userTitle}>{top3[2].title}</Text>
      <Text style={[styles.score, {color: '#2e7d32'}]}>{top3[2].points}</Text>
    </View>
  )}
</View>

      {/* Table Header */}
      <View style={styles.tableHeader}>
        <Text style={[styles.headerCell, styles.rankColumn]}>Hạng</Text>
        <Text style={[styles.headerCell, styles.nameColumn]}>Tên</Text>
        <Text style={[styles.headerCell, styles.titleColumn]}>Chức danh</Text>
        <Text style={[styles.headerCell, styles.pointsColumn]}>Điểm</Text>
      </View>
      
      <FlatList
        data={others}
        keyExtractor={(item) => item.id}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={[styles.cell, styles.rankColumn, styles.rankNumber]}>{item.rank}</Text>
            <Text style={[styles.cell, styles.nameColumn, styles.boldText]} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={[styles.cell, styles.titleColumn, styles.italicText]} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={[styles.cell, styles.pointsColumn, styles.scoreText]}>{item.points}</Text>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Chưa có dữ liệu xếp hạng</Text>
          </View>
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5E6" },
  centered: { justifyContent: "center", alignItems: "center" },
  header: {
    backgroundColor: "#2e7d32",
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "white",
    letterSpacing: 2,
  },
  loadingText: { marginTop: 10, fontSize: 14, color: "#666" },
  
  // Podium
  top3Podium: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    marginTop: 20,
    marginBottom: 20,
  },
  podiumItem: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10,
    marginHorizontal: 5,
    // width: width * 0.28,
    width: "30%",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    flex: 1,
  },
  firstPlace: { height: 200, backgroundColor: "#FFF9C4", borderColor: "#FFD700", borderWidth: 1, zIndex: 2 },
  secondPlace: { height: 180, backgroundColor: "#E3F2FD", borderColor: "#B0BEC5", borderWidth: 1 },
  thirdPlace: { height: 170, backgroundColor: "#EFEBE9", borderColor: "#A1887F", borderWidth: 1 },
  
  avatarImage: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#eee', marginBottom: 5 },
  rankLabel: { fontSize: 24, marginBottom: 2 },
  name: { fontWeight: "bold", fontSize: 12, color: "#333", textAlign: "center" },
  userTitle: { fontSize: 9, color: "#666", textAlign: "center", marginTop: 2 },
  score: { fontWeight: "bold", color: "#2e7d32", fontSize: 13, marginTop: 5 },

  // Table
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#2e7d32",
    marginHorizontal: 10,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 5,
  },
  headerCell: { color: "#fff", fontWeight: "bold", fontSize: 13, textAlign: "center" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 10,
    marginVertical: 4,
    paddingVertical: 15,
    borderRadius: 10,
    elevation: 2,
  },
  cell: { textAlign: "center", fontSize: 13, color: "#444" },
  rankNumber: { fontWeight: "bold", color: "#2e7d32" },
  boldText: { fontWeight: "600" },
  italicText: { fontStyle: "italic", fontSize: 11, color: "#777" },
  scoreText: { fontWeight: "bold", color: "#2e7d32" },

  // Columns Width
  rankColumn: { flex: 1 },
  nameColumn: { flex: 2.5, textAlign: 'left', paddingLeft: 10 },
  titleColumn: { flex: 2 },
  pointsColumn: { flex: 1.2 },

  emptyContainer: { padding: 50, alignItems: "center" },
  emptyText: { color: "#999" },
  badgeContainer: {
    marginBottom: 5,
  },
})

export default LeaderboardScreen