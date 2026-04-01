"use client"

import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

// ✅ Stack navigation cho auth
export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainTabs: undefined; // ✅ Tab navigator
  PostScreen: undefined; // ✅ Modal screens
  Home: undefined; // ✅ Home screen
  ProfileStack: {
    screen: keyof ProfileStackParamList;
    params?: any;
  }; // { userId: string }
  SplashScreen: undefined;
  ProfileScreen: undefined; // ✅ Profile screen without userId param
  LearnScreen: undefined; // ✅ Learn screen
  TheoryScreen: undefined; // ✅ Theory screen
  I: undefined; // ✅ Theory lesson I
  II: undefined; // ✅ Theory lesson II
  III: undefined; // ✅ Theory lesson III
  IV: undefined; // ✅ Theory lesson IV
  V: undefined; // ✅ Theory lesson V
  ExerciseScreen: undefined; // ✅ Exercise screen
  lythuyetpindien: undefined; // ✅ Theory lesson for pin điện
  pindienvamoitruong: undefined; // ✅ Theory lesson for pin điện và môi trường
  EditProfileScreen: undefined; // ✅ Edit profile screen
  p1: undefined; // ✅ Theory lesson for pin điện
  p2: undefined; // ✅ Theory lesson for pin điện
  p3: undefined; // ✅ Theory lesson for pin điện
  p4: undefined; // ✅ Theory lesson for pin điện
  p5: undefined; // ✅ Theory lesson for pin điện
  QuizScreen: undefined; // ✅ Quiz screen
  CommentScreen: {
  postId: string
  comments: Comment[]
}
  ChatbotScreen: undefined; // ✅ Chatbot screen
  RequestScreen: undefined; // ✅ Request screen
  ConfirmScreen: {
    fullName: string;
    contactInfo: string;
    pinCount: string;
    pinType?: string;
    address: string;
    timeSlot: string;
  };
  RedeemScreen: undefined; // ✅ Redeem screen
  HistoryScreen: undefined; // ✅ History screen
  SearchScreen: undefined
  FriendsScreen: undefined
  NotificationScreen: undefined
  thuhoixulypincu: undefined
  UserProfile: { userId: string } // ✅ User profile screen with userId param
  InboxScreen: undefined // ✅ Inbox screen
  ChatScreen: {
    userId: string // ID của người dùng để trò chuyện
    userName: string // Tên người dùng để hiển thị trong tiêu đề 
    userAvatar?: string // URL ảnh đại diện của người dùng (tùy chọn)
  }
  FollowingListScreen: undefined // ✅ Following list screen
  ChatListScreen: undefined // ✅ Chat list screen
  GroupScreen: undefined // ✅ Group screen
  GroupDetail: { groupId: string; groupName: string }; // ✅ Group detail screen với groupId và groupName
  ChatGroupScreen: {
    groupId: string; // ID của nhóm để trò chuyện
    groupName: string; // Tên nhóm để hiển thị trong tiêu đề
  }
} & ProfileStackParamList

// ✅ Tab navigation cho main app
export type TabParamList = {
  HomeTab: undefined
  MapTab: undefined
  LeaderboardTab: undefined
  ProfileTab: undefined
  Chatbot: undefined
}

// ✅ User type cho React Native Firebase
export interface User {
  uid: string
  name: string
  email: string
  title: string
  points: number
  maxPoints: number
  followers: string[]
  following: string[]
  rank: number
  avatar?: string | null
  bio?: string
  createdAt: any // React Native Firebase Timestamp
  updatedAt: any // React Native Firebase Timestamp
  avatarURL?: string // URL ảnh đại diện (có thể null)
}

// ✅ Post type cho React Native Firebase
export interface Post {
  id: string
  userId: string
  userName: string
  content: string
  caption?: string
  imageUrl?: string
  likes: string[]
  comments: Comment[]
  createdAt: any // React Native Firebase Timestamp
  updatedAt: any // React Native Firebase Timestamp
}

// ✅ Comment type
export interface Comment {
  id: string
  userId: string
  userName: string
  content: string
  createdAt: any
  userAvatar?: string | null
}

// ✅ Leaderboard type
export interface LeaderboardUser {
  id: string
  rank: number
  name?: string
  title?: string
  points: number
}

export type ProfileStackParamList = {
  Profile: undefined;
  GuideScreen: undefined;
  RequestScreen: undefined;
  RedeemScreen: undefined;
  LearnScreen: undefined;
  HistoryScreen: undefined;
  EditProfileScreen: undefined;
  ConfirmScreen: {
    fullName: string;
    contactInfo: string;
    pinCount: string;
    pinType?: string;
    address: string;
    timeSlot: string;
  };
  GroupScreen: undefined;
};

export type LearningStackParamList = {
  TheoryScreen: undefined;
  lythuyetpindien: undefined;
  I: undefined;
  II: undefined;
  III: undefined;
  IV: undefined;
  V: undefined;
  pindienvamoitruong: undefined;
  p1: undefined; // ✅ Theory lesson for pin điện
  p2: undefined; // ✅ Theory lesson for pin điện
  p3: undefined; // ✅ Theory lesson for pin điện
  p4: undefined; // ✅ Theory lesson for pin điện
  p5: undefined; // ✅ Theory lesson for pin điện
  thuhoixulypincu: undefined
};

export interface PostComment {
  id: string
  userId: string
  userName: string
  content: string
  createdAt: any
}

export interface Message {
  id: string
  text: string
  fromUser: boolean
}

export interface PostItemProps {
  id: string
  name: string
  content: string
  createdAt: any
  likes: number // ✅ Đã sửa: Thay đổi từ string[] sang number
  likedBy?: string[]
  caption?: string
  comments: Comment[] // ✅ sửa lại đúng kiểu
  userId: string  // 👈 Thêm userId
}

export interface HistoryItem {
  id: string; // Firestore doc ID
  userId: string;
  type: 'like' | 'comment' | 'post' | 'redeem' | 'request';
  title: string; // Ví dụ: "Bạn đã thích bài viết"
  description: string; // Chi tiết hơn
  time: Date; // hoặc Date nếu đã convert
}

export type GroupDetailScreenProps = {
  route: RouteProp<{ params: { groupId: string; groupName: string } }, "params">;
  navigation: StackNavigationProp<any>;
};