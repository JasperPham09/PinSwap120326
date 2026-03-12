"use client"

import React, { useEffect, useState } from "react"
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Linking,
  Alert,
  Modal,
  FlatList,
  Image,
  ActivityIndicator,
  Dimensions,
} from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"
import firestore from "@react-native-firebase/firestore"
import mapAlternativesData from "../docs/map-alternatives-comparison.json"

const { width: SCREEN_WIDTH } = Dimensions.get("window")
const scale = SCREEN_WIDTH / 375 // chuẩn 375pt width

interface CollectionPoint {
  info: string
  id: string
  name: string
  address: string
  phone?: string
  hours: string
  coordinates: { lat: number; lng: number }
}

interface MapAlternative {
  id: string
  name: string
  urlTemplate: string
  icon: string
  color: string
  cost: string
  setup: string
  image?: string
}

const MapScreen: React.FC = () => {
  const [selectedPoint, setSelectedPoint] = useState<CollectionPoint | null>(null)
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedMap, setSelectedMap] = useState<string | null>(null)
  const [collectionPoints, setCollectionPoints] = useState<CollectionPoint[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const mapAlternatives: MapAlternative[] = mapAlternativesData.options.map((item: any) => ({
    ...item,
    cost: item.cost ?? "",
  }))

  const fetchLocations = async () => {
    setIsLoading(true)
    try {
      const snapshot = await firestore().collection("locations").get()
      const data: CollectionPoint[] = []
      snapshot.forEach((doc) => {
        const point = doc.data()
        const id = doc.id
        if (point.coordinates?.lat && point.coordinates?.lng) {
          data.push({ ...(point as CollectionPoint), id })
        }
      })
      setCollectionPoints(data)
    } catch (error) {
      console.error("Lỗi khi lấy điểm thu gom:", error)
      Alert.alert("Lỗi", "Không thể tải danh sách điểm thu gom")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchLocations()
  }, [])

  const openMapDirectly = (mapApp: MapAlternative) => {
    if (!collectionPoints.length) {
      Alert.alert("Thông báo", "Không có điểm thu gom nào để hiển thị trên bản đồ.")
      return
    }
    const { lat, lng } = collectionPoints[0].coordinates
    const url = mapApp.urlTemplate.replace("{lat}", lat.toString()).replace("{lng}", lng.toString())
    Linking.openURL(url).catch(() => Alert.alert("Lỗi", `Không thể mở ${mapApp.name}`))
  }

  const openInMaps = (point: CollectionPoint) => {
    setSelectedPoint(point)
    setModalVisible(true)
  }

  const handleConfirm = () => {
    setModalVisible(false)
    if (!selectedMap || !selectedPoint) return
    const { lat, lng } = selectedPoint.coordinates
    const selected = mapAlternatives.find((item) => item.id === selectedMap)
    if (!selected) return
    const url = selected.urlTemplate.replace("{lat}", lat.toString()).replace("{lng}", lng.toString())
    Linking.openURL(url).catch(() => Alert.alert("Lỗi", "Không thể mở ứng dụng bản đồ"))
  }

  const callPhone = (phone: string) => {
    Linking.openURL(`tel:${phone}`).catch(() => Alert.alert("Lỗi", "Không thể thực hiện cuộc gọi."))
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>ĐIỂM THU GOM PIN</Text>
          <Text style={styles.headerSubtitle}>Tìm điểm thu gom gần bạn nhất</Text>
        </View>

        {/* Map alternatives */}
        <View style={styles.mapAlternatives}>
          <Text style={styles.alternativesTitle}>📱 Xem trên bản đồ:</Text>
          <View style={styles.mapGrid}>
            {mapAlternatives.map((mapApp) => (
              <TouchableOpacity
                key={mapApp.id}
                style={styles.mapGridItem}
                onPress={() => openMapDirectly(mapApp)}
              >
                {mapApp.image ? (
                  <Image
                    source={{ uri: mapApp.image }}
                    style={styles.mapGridImage}
                    resizeMode="contain"
                  />
                ) : (
                  <Ionicons name={mapApp.icon as any} size={28 * scale} color={mapApp.color} />
                )}
                <Text style={styles.mapGridText}>{mapApp.name}</Text>
                <Text style={styles.mapGridSubtext}>{mapApp.cost}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Collection points */}
        <View style={styles.listContainer}>
          <Text style={styles.listTitle}>📍 Địa điểm thu gom pin cũ</Text>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#2e7d32" />
              <Text style={styles.loadingText}>Đang tải điểm thu gom...</Text>
            </View>
          ) : collectionPoints.length > 0 ? (
            <FlatList
              data={collectionPoints}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.pointCard, selectedPoint?.id === item.id && styles.pointCardSelected]}
                  onPress={() => setSelectedPoint(item)}
                >
                  <View style={styles.pointHeader}>
                    <View style={styles.pointInfo}>
                      <Text style={styles.pointName}>{item.name || "Chưa xác định"}</Text>
                    </View>
                    <View style={styles.pointActions}>
                      <TouchableOpacity style={styles.actionButton} onPress={() => openInMaps(item)}>
                        <Ionicons name="map-outline" size={20 * scale} color="#2e7d32" />
                      </TouchableOpacity>
                      {item.phone && (
                        <TouchableOpacity style={styles.actionButton} onPress={() => callPhone(item.phone)}>
                          <Ionicons name="call-outline" size={20 * scale} color="#2e7d32" />
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>

                  <Text style={styles.pointAddress}>📍 {item.address || "Chưa xác định"}</Text>
                  <Text style={styles.pointHours}>🕒 {item.hours || "Chưa xác định"}</Text>
                  {item.phone && <Text style={styles.pointPhone}>📞 {item.phone}</Text>}

                  {selectedPoint?.id === item.id && (
                    <View style={styles.expandedInfo}>
                      <Text style={styles.expandedTitle}>Thông tin chi tiết:</Text>
                      <Text style={styles.expandedText}>{item.info || "Không có thông tin"}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              )}
              scrollEnabled={false}
            />
          ) : (
            <Text style={styles.emptyListText}>Không tìm thấy điểm thu gom nào.</Text>
          )}
        </View>

        <View style={styles.bottomInfo}>
          <Text style={styles.bottomText}>💡 Nhấn vào điểm để xem thêm thông tin</Text>
          <Text style={styles.bottomSubtext}>Kéo xuống để xem thêm điểm thu gom khác</Text>
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Mở "{selectedPoint?.name}" trong:</Text>
            <FlatList
              data={mapAlternatives}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.modalOption, selectedMap === item.id && styles.modalOptionSelected]}
                  onPress={() => setSelectedMap(item.id)}
                >
                  {item.image ? (
                    <Image
                      source={{ uri: item.image }}
                      style={styles.modalOptionImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <Ionicons name={item.icon as any} size={24 * scale} color={item.color} />
                  )}
                  <View style={styles.modalOptionInfo}>
                    <Text style={styles.modalOptionText}>{item.name}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleConfirm}
                disabled={!selectedMap || !selectedPoint}
              >
                <Text style={styles.confirmButtonText}>Xác nhận</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Hủy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5E6" },
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 20 },
  header: {
    backgroundColor: "#2e7d32",
    padding: 20 * scale,
    borderBottomLeftRadius: 20 * scale,
    borderBottomRightRadius: 20 * scale,
    marginBottom: 15 * scale,
  },
  headerTitle: { fontSize: 24 * scale, fontWeight: "bold", color: "white", textAlign: "center" },
  headerSubtitle: { fontSize: 14 * scale, color: "white", textAlign: "center", marginTop: 5 * scale },
  mapAlternatives: {
    backgroundColor: "white",
    marginHorizontal: 15 * scale,
    marginBottom: 15 * scale,
    borderRadius: 15 * scale,
    padding: 15 * scale,
  },
  alternativesTitle: { fontSize: 16 * scale, fontWeight: "bold", color: "#2e7d32", marginBottom: 15 * scale, textAlign: "center" },
  mapGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  mapGridItem: { width: "48%", alignItems: "center", padding: 15 * scale, borderRadius: 12 * scale, backgroundColor: "#F8F9FA", marginBottom: 10 * scale },
  mapGridImage: { width: 36 * scale, height: 36 * scale, marginBottom: 4 * scale, borderRadius: 8 * scale, backgroundColor: "#fff" },
  mapGridText: { fontSize: 12 * scale, color: "#333", marginTop: 8 * scale, fontWeight: "600", textAlign: "center" },
  mapGridSubtext: { fontSize: 10 * scale, color: "#666", marginTop: 2 * scale, textAlign: "center" },
  listContainer: { paddingHorizontal: 15 * scale },
  listTitle: { fontSize: 18 * scale, fontWeight: "bold", color: "#2e7d32", marginBottom: 15 * scale, textAlign: "center" },
  pointCard: { backgroundColor: "white", borderRadius: 15 * scale, padding: 15 * scale, marginBottom: 10 * scale },
  pointCardSelected: { borderWidth: 2, borderColor: "#2e7d32" },
  pointHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 * scale },
  pointInfo: { flex: 1 },
  pointName: { fontSize: 16 * scale, fontWeight: "bold", color: "#333", marginBottom: 5 * scale },
  pointActions: { flexDirection: "row", gap: 10 * scale },
  actionButton: { padding: 8 * scale, borderRadius: 8 * scale, backgroundColor: "#F0F8F0" },
  pointAddress: { fontSize: 14 * scale, color: "#666", marginBottom: 5 * scale },
  pointHours: { fontSize: 14 * scale, color: "#666", marginBottom: 5 * scale },
  pointPhone: { fontSize: 14 * scale, color: "#2e7d32", fontWeight: "500" },
  expandedInfo: { marginTop: 15 * scale, padding: 15 * scale, backgroundColor: "#F8F9FA", borderRadius: 10 * scale },
  expandedTitle: { fontSize: 14 * scale, fontWeight: "bold", color: "#2e7d32", marginBottom: 8 * scale },
  expandedText: { fontSize: 13 * scale, color: "#666", marginBottom: 3 * scale },
  bottomInfo: { backgroundColor: "#E8F5E8", padding: 15 * scale, margin: 15 * scale, borderRadius: 10 * scale },
  bottomText: { fontSize: 12 * scale, color: "#2e7d32", textAlign: "center", fontStyle: "italic" },
  bottomSubtext: { fontSize: 11 * scale, color: "#666", textAlign: "center", marginTop: 5 * scale, fontStyle: "italic" },
  modalOverlay: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalContent: { backgroundColor: "#fff", padding: 20 * scale, borderRadius: 15 * scale, width: "90%", maxWidth: 350 * scale },
  modalTitle: { fontSize: 18 * scale, fontWeight: "bold", marginBottom: 15 * scale, textAlign: "center", color: "#2e7d32" },
  modalOption: { flexDirection: "row", alignItems: "center", padding: 15 * scale, borderWidth: 1, borderColor: "#E0E0E0", borderRadius: 10 * scale, marginBottom: 10 * scale },
  modalOptionSelected: { borderColor: "#2e7d32", backgroundColor: "#F0F8F0" },
  modalOptionImage: { width: 32 * scale, height: 32 * scale, marginRight: 12 * scale, borderRadius: 7 * scale, backgroundColor: "#fff" },
  modalOptionInfo: { flex: 1, marginLeft: 15 * scale },
  modalOptionText: { fontSize: 16 * scale, color: "#333" },
  modalButtons: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 * scale },
  modalButton: { flex: 1, padding: 15 * scale, borderRadius: 10 * scale, alignItems: "center", marginHorizontal: 5 * scale },
  confirmButton: { backgroundColor: "#2e7d32" },
  confirmButtonText: { color: "white", fontWeight: "bold" },
  cancelButton: { backgroundColor: "#E0E0E0" },
  cancelButtonText: { color: "#666", fontWeight: "bold" },
  loadingContainer: { justifyContent: "center", alignItems: "center", paddingVertical: 20 * scale },
  loadingText: { marginTop: 10 * scale, fontSize: 16 * scale, color: "#666" },
  emptyListText: { textAlign: "center", marginTop: 20 * scale, color: "#888", fontSize: 16 * scale },
})

export default MapScreen
