"use client"

import type React from "react"
import { View, Text, StyleSheet } from "react-native"

// ✅ Test import vector icons
let Ionicons: any = null
try {
  Ionicons = require("react-native-vector-icons/Ionicons").default
} catch (error) {
  console.error("❌ Vector Icons import failed:", error)
}

const VectorIconTest: React.FC = () => {
  if (!Ionicons) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>❌ Vector Icons không load được</Text>
        <Text style={styles.helpText}>Cần setup react-native-vector-icons</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✅ Vector Icons Test</Text>
      <View style={styles.iconRow}>
        <Ionicons name="home" size={30} color="#4C7744" />
        <Text style={styles.iconLabel}>home</Text>
      </View>
      <View style={styles.iconRow}>
        <Ionicons name="map" size={30} color="#4C7744" />
        <Text style={styles.iconLabel}>map</Text>
      </View>
      <View style={styles.iconRow}>
        <Ionicons name="trophy" size={30} color="#4C7744" />
        <Text style={styles.iconLabel}>trophy</Text>
      </View>
      <View style={styles.iconRow}>
        <Ionicons name="person" size={30} color="#4C7744" />
        <Text style={styles.iconLabel}>person</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F5E6",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#4C7744",
  },
  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    width: "80%",
  },
  iconLabel: {
    marginLeft: 15,
    fontSize: 16,
    color: "#333",
  },
  errorText: {
    fontSize: 18,
    color: "#dc3545",
    textAlign: "center",
    marginBottom: 10,
  },
  helpText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
})

export default VectorIconTest
