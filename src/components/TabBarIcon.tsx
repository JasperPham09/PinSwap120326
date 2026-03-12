"use client"

import type React from "react"
import { View, StyleSheet, Text } from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"

interface TabBarIconProps {
  name: string
  focused: boolean
  color: string
  size: number
  badge?: number
}

// ✅ Component tùy chỉnh cho tab bar icon
const TabBarIcon: React.FC<TabBarIconProps> = ({ name, focused, color, size, badge }) => {
  return (
    <View style={styles.container}>
      <Ionicons name={name} size={size} color={color} />

      {/* ✅ Badge notification */}
      {badge && badge > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge > 99 ? "99+" : badge.toString()}</Text>
        </View>
      )}

      {/* ✅ Active indicator dot */}
      {focused && <View style={[styles.activeDot, { backgroundColor: color }]} />}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -10,
    backgroundColor: "#FF3B30",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 2,
  },
})

export default TabBarIcon
