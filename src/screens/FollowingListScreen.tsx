import React, { useEffect, useState } from "react"
import { View, Text, FlatList, Image, StyleSheet } from "react-native"
import firestore from "@react-native-firebase/firestore"
import auth from "@react-native-firebase/auth"
import { User } from "../@types/types" // import interface của bạn

const FollowingList = () => {
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    const fetchFollowingUsers = async () => {
      try {
        const uid = auth().currentUser?.uid
        if (!uid) return

        // Lấy user hiện tại
        const userDoc = await firestore().collection("users").doc(uid).get()
        const userData = userDoc.data() as User

        if (!userData?.following || userData.following.length === 0) {
          setUsers([])
          return
        }

        // Query tất cả user trong following[]
        const snapshot = await firestore()
          .collection("users")
          .where("uid", "in", userData.following)
          .get()

        const fetchedUsers: User[] = snapshot.docs.map(
          (doc) => doc.data() as User
        )

        setUsers(fetchedUsers)
      } catch (error) {
        console.error("Error fetching following users:", error)
      }
    }

    fetchFollowingUsers()
  }, [])

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.uid}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            <Image
              source={{ uri: item.avatar || "https://via.placeholder.com/50" }}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
              <Text style={styles.bio}>{item.bio || "Chưa có bio"}</Text>
              <Text style={styles.points}>Điểm: {item.points}</Text>
              <Text style={styles.rank}>Rank: {item.rank}</Text>
            </View>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  name: { fontSize: 16, fontWeight: "bold" },
  email: { fontSize: 14, color: "#555" },
  bio: { fontSize: 12, fontStyle: "italic", color: "#777" },
  points: { fontSize: 13, color: "#000" },
  rank: { fontSize: 13, color: "#000" },
})

export default FollowingList