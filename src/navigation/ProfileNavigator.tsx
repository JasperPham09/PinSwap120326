import React from "react"
import { createNativeStackNavigator } from "@react-navigation/native-stack"

import ProfileScreen from "../screens/ProfileScreen"
import GuideScreen from "../screens/GuideScreen"
import RequestScreen from "../screens/RequestScreen"
import RedeemScreen from "../screens/RedeemScreen"
import LearnScreen from "../screens/LearnScreen"
import HistoryScreen from "../screens/HistoryScreen"
import EditProfileScreen from "../screens/EditProfileScreen"
import ConfirmScreen from "../screens/ConfirmScreen"
import GroupScreen from "../screens/GroupScreen"

export type ProfileStackParamList = {
  Profile: undefined
  GuideScreen: undefined
  RequestScreen: undefined
  RedeemScreen: undefined
  LearnScreen: undefined
  HistoryScreen: undefined
  EditProfileScreen: undefined
  ConfirmScreen: {
    fullName: string
    contactInfo: string
    pinCount: string
    pinType: string
    address: string
    timeSlot: string
  }
  GroupScreen: undefined
}

const Stack = createNativeStackNavigator<ProfileStackParamList>()

const ProfileNavigator: React.FC = () => {
  return (
      <Stack.Navigator
        initialRouteName="Profile"
        screenOptions={{
          headerStyle: { backgroundColor: "#2e7d32" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="GuideScreen"
          component={GuideScreen}
          options={{ title: "Hướng dẫn" }}
        />
        <Stack.Screen
          name="RequestScreen"
          component={RequestScreen}
          options={{ title: "Thu gom" }}
        />
        <Stack.Screen
          name="RedeemScreen"
          component={RedeemScreen}
          options={{ title: "Đổi quà" }}
        />
        <Stack.Screen
          name="LearnScreen"
          component={LearnScreen}
          options={{ title: "Học tập" }}
        />
        <Stack.Screen
          name="HistoryScreen"
          component={HistoryScreen}
          options={{ title: "Lịch sử" }}
        />
        <Stack.Screen
          name="EditProfileScreen"
          component={EditProfileScreen}
          options={{ title: "Chỉnh sửa hồ sơ" }}
        />
        <Stack.Screen
          name="ConfirmScreen"
          component={ConfirmScreen}
          options={{ title: "Xác nhận yêu cầu" }}
        />
        <Stack.Screen
          name="GroupScreen"
          component={GroupScreen}
          options={{ title: "Hội nhóm" }}
        />
      </Stack.Navigator>
  )
}

export default ProfileNavigator
