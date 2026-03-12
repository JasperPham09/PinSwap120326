// "use client"

// import type React from "react"
// import { View, Text, StyleSheet, ScrollView } from "react-native"
// import Ionicons from "react-native-vector-icons/Ionicons"

// // ✅ Component để test tất cả icons
// const IconTest: React.FC = () => {
//   const icons = [
//     "home",
//     "home-outline",
//     "map",
//     "map-outline",
//     "trophy",
//     "trophy-outline",
//     "person",
//     "person-outline",
//     "person-circle",
//     "person-circle-outline",
//     "location",
//     "location-outline",
//   ]

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>🧪 Icon Test</Text>
//       <View style={styles.grid}>
//         {icons.map((iconName) => (
//           <View key={iconName} style={styles.iconItem}>
//             <Ionicons name={iconName as any} size={30} color="#4C7744" />
//             <Text style={styles.iconName}>{iconName}</Text>
//           </View>
//         ))}
//       </View>
//     </ScrollView>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F5F5E6",
//     padding: 20,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 20,
//     color: "#4C7744",
//   },
//   grid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   iconItem: {
//     width: "45%",
//     alignItems: "center",
//     backgroundColor: "white",
//     padding: 15,
//     marginBottom: 15,
//     borderRadius: 10,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 1,
//     },
//     shadowOpacity: 0.22,
//     shadowRadius: 2.22,
//     elevation: 3,
//   },
//   iconName: {
//     marginTop: 8,
//     fontSize: 12,
//     color: "#666",
//     textAlign: "center",
//   },
// })

// export default IconTest
