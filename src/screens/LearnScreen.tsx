import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
// import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

type ProfileStackParamList = {
  Profile: undefined;
  TheoryScreen: undefined;
  ExerciseScreen: undefined;
};

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const scale = (size: number) => (SCREEN_WIDTH / 375) * size;
const verticalScale = (size: number) => (SCREEN_HEIGHT / 812) * size;

export default function LearnScreen() {
  const navigation = useNavigation<StackNavigationProp<ProfileStackParamList>>();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.cardRow}>
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('TheoryScreen')}>
            <Ionicons name="library-outline" size={scale(48)} color="#4a6f43" style={styles.cardIcon1} />
            <Text style={styles.text2}>LÝ THUYẾT</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ExerciseScreen')}>
            <Ionicons name="reader-outline" size={scale(44)} color="#4a6f43" style={styles.cardIcon2} />
            <Text style={styles.text1}>BÀI TẬP</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <View style={styles.infoHeader}>
            <Ionicons name="information-circle-outline" size={scale(24)} color="#4a6f43" />
            <Text style={styles.infoTitle}>  Giới thiệu về pin điện</Text>
          </View>
          <Text style={styles.infoText}>
            Trong thế giới hiện đại, pin đã trở thành một phần không thể thiếu trong cuộc sống hàng ngày. Từ chiếc điều khiển tivi, điện thoại thông minh, đồng hồ đeo tay, cho đến xe điện hay vệ tinh ngoài không gian – tất cả đều cần pin để hoạt động.{"\n\n"}
            Với khả năng lưu trữ và cung cấp năng lượng, pin cho phép các thiết bị điện tử hoạt động mà không cần cắm trực tiếp vào nguồn điện, giúp con người linh hoạt và tiện lợi hơn trong sinh hoạt cũng như công việc.{"\n\n"}
            Tuy nhiên, đằng sau sự tiện lợi đó là cả một câu chuyện thú vị về cấu tạo, nguyên lý hoạt động và tác động môi trường của pin. Để hiểu rõ hơn về cách mà một viên pin nhỏ có thể thắp sáng một bóng đèn hay vận hành cả một thiết bị, chúng ta cần tìm hiểu đến khái niệm pin điện – một loại nguồn điện hóa học được ứng dụng rộng rãi.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#edf2cc',
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(24),
    paddingHorizontal: scale(24),
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: scale(24),
  },
  card: {
    backgroundColor: '#d4f1e3',
    borderRadius: scale(16),
    paddingVertical: verticalScale(32),
    paddingHorizontal: scale(24),
    alignItems: 'center',
    justifyContent: 'center',
    width: scale(150),
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  cardIcon1: {
    marginBottom: verticalScale(4),
  },
  cardIcon2: {
    marginBottom: verticalScale(16),
  },
  text1: {
    fontSize: scale(18),
    lineHeight: verticalScale(22),
    fontWeight: 'bold',
    color: '#355c2a',
    textAlign: 'center',
    letterSpacing: scale(1),
  },
  text2: {
    fontSize: scale(17),
    lineHeight: verticalScale(22),
    fontWeight: 'bold',
    color: '#355c2a',
    textAlign: 'center',
    letterSpacing: scale(1),
    marginTop: verticalScale(10),
  },
  infoBox: {
    backgroundColor: '#f9fbe7',
    borderRadius: scale(12),
    padding: scale(16),
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: scale(4),
    elevation: 3,
    marginTop: verticalScale(18),
    marginBottom: verticalScale(20),
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  infoTitle: {
    fontSize: scale(16),
    fontWeight: 'bold',
    color: '#4a6f43',
  },
  infoText: {
    fontSize: scale(14),
    lineHeight: verticalScale(22),
    color: '#333',
    textAlign: 'justify',
  },
});
