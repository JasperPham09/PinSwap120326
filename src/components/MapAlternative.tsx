// "use client"

// import type React from "react"
// import { View, Text, TouchableOpacity, StyleSheet, Linking, Alert } from "react-native"
// import Ionicons from "react-native-vector-icons/Ionicons"

// interface MapAlternativesProps {
//   latitude: number
//   longitude: number
//   placeName?: string
// }

// const MapAlternatives: React.FC<MapAlternativesProps> = ({ latitude, longitude, placeName = "Điểm thu gom" }) => {
//   const openGoogleMaps = () => {
//     const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
//     Linking.openURL(url).catch(() => {
//       Alert.alert("Lỗi", "Không thể mở Google Maps")
//     })
//   }

//   const openAppleMaps = () => {
//     const url = `http://maps.apple.com/?q=${latitude},${longitude}`
//     Linking.openURL(url).catch(() => {
//       Alert.alert("Lỗi", "Không thể mở Apple Maps")
//     })
//   }

//   const openWaze = () => {
//     const url = `https://waze.com/ul?ll=${latitude},${longitude}&navigate=yes`
//     Linking.openURL(url).catch(() => {
//       Alert.alert("Lỗi", "Không thể mở Waze")
//     })
//   }

//   const showMapOptions = () => {
//     Alert.alert("Chọn ứng dụng bản đồ", `Mở ${placeName} trong:`, [
//       {
//         text: "Google Maps",
//         onPress: openGoogleMaps,
//       },
//       {
//         text: "Apple Maps",
//         onPress: openAppleMaps,
//       },
//       {
//         text: "Waze",
//         onPress: openWaze,
//       },
//       {
//         text: "Hủy",
//         style: "cancel",
//       },
//     ])
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>📍 Xem đường đi</Text>
//       <View style={styles.buttonsRow}>
//         <TouchableOpacity style={styles.mapButton} onPress={openGoogleMaps}>
//           <Ionicons name="map" size={24} color="#4285F4" />
//           <Text style={styles.buttonText}>Google Maps</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.mapButton} onPress={openWaze}>
//           <Ionicons name="navigate" size={24} color="#00D4AA" />
//           <Text style={styles.buttonText}>Waze</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.mapButton} onPress={openAppleMaps}>
//           <Ionicons name="location" size={24} color="#007AFF" />
//           <Text style={styles.buttonText}>Apple Maps</Text>
//         </TouchableOpacity>
//       </View>

//       <TouchableOpacity style={styles.allOptionsButton} onPress={showMapOptions}>
//         <Text style={styles.allOptionsText}>Xem tất cả tùy chọn</Text>
//       </TouchableOpacity>
//     </View>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: "white",
//     borderRadius: 15,
//     padding: 15,
//     margin: 15,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#4C7744",
//     marginBottom: 15,
//     textAlign: "center",
//   },
//   buttonsRow: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     marginBottom: 15,
//   },
//   mapButton: {
//     alignItems: "center",
//     padding: 12,
//     borderRadius: 12,
//     backgroundColor: "#F8F9FA",
//     minWidth: 80,
//   },
//   buttonText: {
//     fontSize: 12,
//     color: "#333",
//     marginTop: 5,
//     fontWeight: "500",
//     textAlign: "center",
//   },
//   allOptionsButton: {
//     backgroundColor: "#4C7744",
//     padding: 12,
//     borderRadius: 8,
//     alignItems: "center",
//   },
//   allOptionsText: {
//     color: "white",
//     fontSize: 14,
//     fontWeight: "500",
//   },
// })

// export default MapAlternatives
