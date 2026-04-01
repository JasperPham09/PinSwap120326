import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  I: undefined;
  II: undefined;
  III: undefined;
  LearnScreen: undefined;
  QuizScreen: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function ExerciseScreen() {
  const navigation = useNavigation<NavigationProp>();

  const confirmStart = (section: keyof RootStackParamList, numQuestions: number, timeMinutes: number) => {
    Alert.alert(
      'Xác nhận',
      `Bắt đầu làm bài?\n\n📄 Số câu: ${numQuestions}\n⏰ Thời gian: ${timeMinutes} phút`,
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Bắt đầu', onPress: () => navigation.navigate(section) },
      ],
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>BÀI TẬP</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <ExerciseCard
          title="CÂU HỎI PIN ĐIỆN VÀ MÔI TRƯỜNG"
          icon="open-outline"
          numQuestions={30}
          timeMinutes={10}
          onPress={() => confirmStart('QuizScreen', 10, 10)}
        />
        {/* <ExerciseCard
          title="II. ĐIỆN CỰC"
          icon="book"
          numQuestions={8}
          timeMinutes={8}
          onPress={() => confirmStart('II', 8, 8)}
        />
        <ExerciseCard
          title="III. THẾ ĐIỆN CỰC"
          icon="book"
          numQuestions={12}
          timeMinutes={12}
          onPress={() => confirmStart('III', 12, 12)}
        /> */}
      </ScrollView>
    </View>
  );
}

const ExerciseCard = ({
  title,
  icon,
  numQuestions,
  timeMinutes,
  onPress,
}: {
  title: string;
  icon: string;
  numQuestions: number;
  timeMinutes: number;
  onPress: () => void;
}) => (
  <TouchableOpacity onPress={onPress} style={styles.card}>
    <View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.meta}>📄 {numQuestions} câu hỏi | ⏰ {timeMinutes} phút</Text>
    </View>
    <View style={styles.iconBottomRight}>
      <Ionicons name={icon} size={36} color="#2e7d32" />
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#edf2cc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2e7d32',
    padding: 16,
    elevation: 4,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
    marginRight: 24,
  },
  content: {
    padding: 16,
    gap: 20,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
    position: 'relative',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e4a21',
  },
  meta: {
    marginTop: 8,
    fontSize: 14,
    color: '#4f4f4f',
  },
  iconBottomRight: {
    position: 'absolute',
    bottom: 16,
    right: 16,
  },
});
