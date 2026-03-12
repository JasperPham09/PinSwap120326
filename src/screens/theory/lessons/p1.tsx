import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  lythuyetpindien: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function LearningScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2e7d32" />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={25} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PIN ĐIỆN VÀ MÔI TRƯỜNG</Text>
        {/* Placeholder for alignment, if needed. Can be removed if not necessary. */}
        <View style={styles.backButton} /> 
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.label}>
            <Text style={styles.labelText}>PHẦN 1: TỔNG QUAN VỀ PIN ĐIỆN</Text>
          </View>

          {/* Section 1.1 */}
          <Text style={styles.sectionTitle}>
            1.1. Khái niệm và vai trò của pin điện trong đời sống hiện đại ⚡
          </Text>
          <Text style={styles.text}>
            - Pin điện là thiết bị lưu trữ năng lượng dưới dạng hóa học, sau đó chuyển đổi thành điện năng khi có nhu cầu sử dụng. Chúng là một trong những phát minh quan trọng nhất giúp cung cấp năng lượng linh hoạt cho nhiều thiết bị, từ điện thoại di động, laptop đến xe điện và các hệ thống năng lượng xanh.
            {'\n'}{'\n'}- Trong đời sống hiện đại, pin đóng vai trò quan trọng trong quá trình chuyển đổi sử dụng năng lượng truyền thống như nhiên liệu hóa thạch sang năng lượng tái tạo như điện gió, điện mặt trời.
          </Text>

          {/* Section 1.2 */}
          <Text style={styles.sectionTitle}>
            1.2. Các loại pin điện phổ biến 🔋📊
          </Text>
          <Text style={styles.text}>
            Hiện nay, có nhiều loại pin điện được sử dụng trong các ứng dụng khác nhau. Một số loại chính bao gồm:
            {'\n'}• Pin kiềm (Alkaline) Loại pin phổ biến trong đời sống gia đình, thường được sử dụng cho đèn pin, đồ chơi, v.v.
            {'\n'}• Pin lithium-ion (Li-ion) Thường được sử dụng trong điện thoại di động, laptop và xe điện. Chúng có mật độ năng lượng cao và tuổi thọ dài.
            {'\n'}• Pin nickel-metal hydride (NiMH) Thường được sử dụng trong các thiết bị điện tử tiêu dùng và xe hybrid.
            {'\n'}• Pin acid-chì (Lead-acid) Thường được sử dụng trong ô tô và hệ thống lưu trữ năng lượng lớn.
          </Text>

          {/* Section 1.3 */}
          <Text style={styles.sectionTitle}>
            1.3. Cấu tạo và nguyên lý hoạt động của pin điện 🔬
          </Text>
          <Text style={styles.text}>
            - Pin điện bao gồm ba thành phần chính:
            {'\n'}+ Điện cực âm (Anode) Là nơi xảy ra quá trình oxy hóa, giải phóng electron.
            {'\n'}+ Điện cực dương (Cathode) Là nơi diễn ra quá trình khử, chứa các ion tương tác.
            {'\n'}+ Chất điện phân (Electrolyte) Chứa các ion di chuyển giữa hai điện cực nhằm duy trì sự cân bằng hóa học.
          </Text>

          <Text style={styles.text}>
            - Nguyên lý hoạt động Khi một mạch điện được kết nối, electron sẽ chuyển đổi từ anode sang cathode, sinh ra dòng điện, trong khi các ion chuyển đổi qua chất điện phân.
            {'\n'}{'\n'}- Pin điện là nền tảng của nhiều đổi mới trong khoa học và công nghệ, nhưng có những điểm đáng quan ngại về tác động môi trường từ sản xuất và thải bỏ.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef3ee', // Nền màu sáng hơn, thân thiện hơn
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Đảm bảo các thành phần dàn đều
    backgroundColor: '#2e7d32', // Màu xanh đậm hơn, chuyên nghiệp hơn
    paddingVertical: 15, // Tăng padding
    paddingHorizontal: 18, // Tăng padding
    borderBottomLeftRadius: 20, // Bo góc lớn hơn
    borderBottomRightRadius: 20, // Bo góc lớn hơn
    elevation: 8, // Tăng độ nổi khối
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  backButton: {
    padding: 5, // Thêm padding cho nút back để dễ bấm hơn
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: 'white',
    fontWeight: '800', // Đậm hơn
    fontSize: 18, // Lớn hơn một chút
  },
  content: {
    padding: 18, // Tăng padding cho nội dung tổng thể
    paddingBottom: 80,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18, // Bo góc lớn hơn cho card
    padding: 22, // Tăng padding bên trong card
    shadowColor: '#000',
    shadowOpacity: 0.08, // Tăng nhẹ shadow
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8, // Tăng shadow radius
    elevation: 6, // Tăng độ nổi khối
    marginTop: 10, // Thêm một chút khoảng cách từ header
  },
  label: {
    position: 'absolute',
    top: -15, // Dịch lên trên một chút để không bị che bởi bo góc
    alignSelf: 'center',
    backgroundColor: '#ffd740', // Màu vàng tươi hơn
    paddingHorizontal: 22,
    paddingVertical: 7,
    borderRadius: 25, // Bo góc tròn hơn
    shadowColor: '#000',
    shadowOpacity: 0.15, // Tăng shadow
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
    zIndex: 10,
    borderWidth: 1, // Thêm border nhẹ
    borderColor: '#ffc107', // Màu border tương đồng
  },
  labelText: {
    fontWeight: '800', // Đậm hơn
    fontSize: 14, // Lớn hơn một chút
    color: '#5a4a00', // Màu chữ đậm hơn để dễ đọc trên nền vàng
    textTransform: 'uppercase', // Chữ hoa để nổi bật
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16, // Lớn hơn một chút
    marginBottom: 8, // Tăng khoảng cách dưới
    marginTop: 25, // Khoảng cách từ label hoặc section trước
    color: '#1a7a3a', // Màu xanh lá cây đậm hơn, phù hợp với chủ đề môi trường
  },
  subsectionTitle: { // Giữ lại cho tương lai nếu có subsection trong phần này
    fontWeight: '600',
    fontSize: 14.5,
    marginBottom: 5,
    marginTop: 15,
    color: '#388e3c',
    paddingLeft: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#81c784',
  },
  text: {
    fontSize: 14.5, // Kích thước chữ tốt hơn cho khả năng đọc
    lineHeight: 24, // Tăng khoảng cách dòng để dễ đọc hơn
    color: '#333333', // Màu chữ đậm hơn để tăng độ tương phản
    marginTop: 6, // Tăng khoảng cách trên
    textAlign: 'justify', // Căn đều văn bản
  },
});