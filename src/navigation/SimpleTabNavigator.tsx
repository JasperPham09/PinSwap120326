"use client"

import type React from "react"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import Ionicons from "react-native-vector-icons/Ionicons"

import HomeScreen from "../screens/HomeScreen"
import MapScreen from "../screens/MapScreen"
import LeaderboardScreen from "../screens/LeaderboardScreen"
import ProfileScreen from "../screens/ProfileScreen"    
import ChatbotScreen from "../screens/ChatbotScreen"

export type TabParamList = {
  HomeTab: undefined
  MapTab: undefined
  LeaderboardTab: undefined
  ProfileTab: undefined
  Chatbot: undefined
}

const Tab = createBottomTabNavigator<TabParamList>()

// ✅ Simple version để test icons
const SimpleTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarActiveTintColor: "#2e7d32",
            tabBarInactiveTintColor: "#8E8E93",
            headerShown: false,
            lazy: true, 
            // tabBarHideOnKeyboard: true,
            // animationEnabled: true,
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: string
    
              // ✅ Debug log để kiểm tra
              console.log("Tab route:", route.name, "focused:", focused)
    
              switch (route.name) {
                case "HomeTab":
                  iconName = focused ? "home" : "home-outline"
                  break
                case "MapTab":
                  iconName = focused ? "map" : "map-outline"
                  break
                case "LeaderboardTab":
                  iconName = focused ? "trophy" : "trophy-outline"
                  break
                case "ProfileTab":
                  iconName = focused ? "person" : "person-outline"
                  break
                case "Chatbot":
                  iconName = focused ? "chatbubble-ellipses" : "chatbubble-ellipses-outline"
                default:
                  iconName = "help-outline"
              }
    
              console.log("Icon name:", iconName, "color:", color, "size:", size)
    
              // ✅ Trả về icon với props đầy đủ
              return <Ionicons name={iconName as any} size={size} color={color} />
            },
            tabBarStyle: {
              backgroundColor: "#FFFFFF",
              borderTopWidth: 1,
              borderTopColor: "#E5E5EA",
              paddingBottom: 8,
              paddingTop: 8,
              height: 65,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: "600",
              marginBottom: 4,
            },
            headerStyle: {
              backgroundColor: "#2e7d32",
            },
            headerTintColor: "#FFFFFF",
            headerTitleStyle: {
              fontWeight: "bold",
              fontSize: 18,
            },
            headerTitleAlign: "center",
          })}
        >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          title: "Trang chủ",
          tabBarIcon: ({ focused, color, size }) => <Ionicons name = {focused ? "home" : "home-outline"} size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="MapTab"
        component={MapScreen}
        options={{
          title: "Bản đồ",
          tabBarIcon: ({ focused, color, size }) => <Ionicons name = {focused ? "map" : "map-outline"} size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="LeaderboardTab"
        component={LeaderboardScreen}
        options={{
          title: "Xếp hạng",
          tabBarIcon: ({ focused, color, size }) => <Ionicons name = {focused ? "trophy" : "trophy-outline"} size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Chatbot"
        component={ChatbotScreen}
        options={{
          title: 'Trợ lý AI',
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => <Ionicons name = {focused ? "aperture" : "aperture-outline"} size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: "Hồ sơ",
          tabBarIcon: ({ focused, color, size }) => <Ionicons name = {focused ? "person" : "person-outline"} size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  )
}

export default SimpleTabNavigator
