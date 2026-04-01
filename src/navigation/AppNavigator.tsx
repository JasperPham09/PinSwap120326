// AppNavigator.tsx
import React from "react"
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../@types/types';

import SimpleTabNavigator from "./SimpleTabNavigator"
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ProfileNavigator from "./ProfileNavigator"
import PostScreen from '../screens/PostScreen';
import LearnScreen from '../screens/LearnScreen';
import TheoryScreen from '../screens/TheoryScreen';
import ExerciseScreen from '../screens/ExerciseScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import I from '../screens/theory/lessons/I';
import lythuyetpindien from '../screens/theory/lythuyetpindien';
import II from '../screens/theory/lessons/II';
import III from '../screens/theory/lessons/III';
import IV from '../screens/theory/lessons/IV';
import V from '../screens/theory/lessons/V';
import pindienvamoitruong from '../screens/theory/pindienvamoitruong';
import p1 from '../screens/theory/lessons/p1';
import p2 from '../screens/theory/lessons/p2';
import p3 from '../screens/theory/lessons/p3';
import p4 from '../screens/theory/lessons/p4';
import p5 from '../screens/theory/lessons/p5';
import QuizScreen from "../screens/QuizScreen";
import CommentScreen from "../screens/CommentScreen";
import RedeemScreen from "../screens/RedeemScreen";
import RequestScreen from "../screens/RequestScreen";
import ConfirmScreen from "../screens/ConfirmScreen";
import ChatbotScreen from "../screens/ChatbotScreen";
import GuideScreen from "../screens/GuideScreen";
import SearchScreen from "../screens/SearchScreen";
import FriendsScreen from "../screens/FriendsScreen";
import NotificationScreen from "../screens/NotificationScreen"
import InboxScreen from "../screens/InboxScreen";
import thuhoixulypincu from "../screens/theory/lessons/thuhoixulypincu";
import UserProfile from "../screens/UserProfileScreen";
import ChatScreen from "../screens/ChatScreen";
import FollowingList from "../screens/FollowingListScreen";
import ChatListScreen from "../screens/ChatListScreen";
import GroupScreen from "../screens/GroupScreen";
import GroupDetailScreen from "../screens/GroupDetailScreen";
import ChatGroupScreen from "../screens/ChatGroupScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
      <Stack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
      >
        <Stack.Screen name="MainTabs" component={SimpleTabNavigator} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="ProfileStack" component={ProfileNavigator} />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
        <Stack.Screen name="PostScreen" component={PostScreen} />
        <Stack.Screen name="LearnScreen" component={LearnScreen} />
        <Stack.Screen name="TheoryScreen" component={TheoryScreen} />
        <Stack.Screen name="ExerciseScreen" component={ExerciseScreen} />
        <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />
        <Stack.Screen name="I" component={I} />
        <Stack.Screen name="lythuyetpindien" component={lythuyetpindien} />
        <Stack.Screen name="II" component={II} />
        <Stack.Screen name="III" component={III} />
        <Stack.Screen name="IV" component={IV} />
        <Stack.Screen name="V" component={V} />
        <Stack.Screen name="pindienvamoitruong" component={pindienvamoitruong} />
        <Stack.Screen name="p1" component={p1} />
        <Stack.Screen name="p2" component={p2} />
        <Stack.Screen name="p3" component={p3} />
        <Stack.Screen name="p4" component={p4} />
        <Stack.Screen name="p5" component={p5} />
        <Stack.Screen name="QuizScreen" component={QuizScreen} />
        <Stack.Screen name="CommentScreen" component={CommentScreen} />
        <Stack.Screen name="RedeemScreen" component={RedeemScreen} />
        <Stack.Screen name="RequestScreen" component={RequestScreen} />
        <Stack.Screen name="ConfirmScreen" component={ConfirmScreen} />
        <Stack.Screen name="ChatbotScreen" component={ChatbotScreen} />
        <Stack.Screen name="GuideScreen" component={GuideScreen} />
        <Stack.Screen name="SearchScreen" component={SearchScreen} />
        <Stack.Screen name="FriendsScreen" component={FriendsScreen} />
        <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
        <Stack.Screen name="InboxScreen" component={InboxScreen} />
        <Stack.Screen name="thuhoixulypincu" component={thuhoixulypincu} />
        <Stack.Screen name="UserProfile" component={UserProfile} />
        <Stack.Screen name="ChatScreen" component={ChatScreen} />
        {/* <Stack.Screen name="FollowingListScreen" component={FollowingList} /> */}
        <Stack.Screen name="ChatListScreen" component={ChatListScreen} />
        <Stack.Screen name="GroupScreen" component={GroupScreen} />
        <Stack.Screen name="GroupDetail" component={GroupDetailScreen} />
        <Stack.Screen name="ChatGroupScreen" component={ChatGroupScreen} />
      </Stack.Navigator>
  );
};

export default AppNavigator;
