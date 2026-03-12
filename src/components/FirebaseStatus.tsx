"use client"

import React, { useEffect } from "react"
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"
import { testFirebaseConnection } from "../services/firebaseConfigApp"

interface FirebaseStatusProps {
  onStatusChange?: (isReady: boolean) => void
}

const FirebaseStatus: React.FC<FirebaseStatusProps> = ({ onStatusChange }) => {
  useEffect(() => {
    let mounted = true
    testFirebaseConnection().then((ok) => {
      if (mounted) onStatusChange?.(ok)
    })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <View>
      {/* Có thể hiển thị trạng thái ở đây nếu muốn */}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  ready: {
    backgroundColor: "#4CAF50",
  },
  notReady: {
    backgroundColor: "#F44336",
  },
  loading: {
    backgroundColor: "#FF9800",
  },
  text: {
    color: "white",
    fontSize: 12,
    flex: 1,
  },
  icon: {
    marginLeft: 5,
  },
})

export default FirebaseStatus
