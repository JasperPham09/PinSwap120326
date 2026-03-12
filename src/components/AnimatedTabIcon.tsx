"use client"

import React, { useEffect } from "react"
import { View, StyleSheet, Animated } from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"

interface AnimatedTabIconProps {
  name: string
  focused: boolean
  color: string
  size: number
}

// ✅ Animated tab icon với scale effect
const AnimatedTabIcon: React.FC<AnimatedTabIconProps> = ({ name, focused, color, size }) => {
  const scaleValue = new Animated.Value(focused ? 1.2 : 1)

  useEffect(() => {
    Animated.spring(scaleValue, {
      toValue: focused ? 1.2 : 1,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start()
  }, [focused, scaleValue])

  // Nếu tên icon có dạng "home" và "home-outline", bạn chỉ cần truyền đúng tên
  // Nếu muốn tự động chuyển, có thể làm như sau:
  const iconName = focused
    ? name.replace("-outline", "") // "home-outline" -> "home"
    : name.endsWith("-outline") ? name : `${name}-outline`; // "home" -> "home-outline"

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.iconContainer, { transform: [{ scale: scaleValue }] }]}>
        <Ionicons name={iconName} size={size} color={color} />
      </Animated.View>

      {/* ✅ Active background circle */}
      {focused && <View style={[styles.activeBackground, { backgroundColor: `${color}20` }]} />}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  iconContainer: {
    zIndex: 2,
  },
  activeBackground: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: 20,
    zIndex: 1,
  },
})

export default AnimatedTabIcon
