import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

// Định nghĩa lại RootStackParamList nếu bạn cần điều hướng đến các màn hình khác
// Ví dụ: RootStackParamList = { Home: undefined, Detail: { id: string } };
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
            <Text style={styles.labelText}>PHẦN 3: XỬ LÝ VÀ TÁI CHẾ PIN ĐIỆN</Text>
          </View>

          {/* Section 3.1 */}
          <Text style={styles.sectionTitle}>
            3.1. Các phương pháp xử lý pin đã qua sử dụng 🗑️
          </Text>
          <Text style={styles.text}>
            - Hiện nay, các phương pháp xử lý pin đã qua sử dụng bao gồm:
            {'\n'}+ Chôn lấp Đây là phương pháp truyền thống nhưng không thân thiện với môi trường, vì các kim loại nặng từ pin có thể rò rỉ và gây ô nhiễm đất và nước ngầm. 🚫
            {'\n'}+ Thiêu hủy Pin được đốt ở nhiệt độ cao để tiêu hủy, nhưng quá trình này có thể phát sinh khí thải độc hại như dioxin hoặc furan, ảnh hưởng tiêu cực đến chất lượng không khí. 🔥💨
            {'\n'}+ Tái chế Phương pháp này thu hồi các kim loại và vật liệu tái sử dụng từ pin, giúp giảm lượng rác thải và hạn chế khai thác tài nguyên thiên nhiên. ✅🌎
          </Text>

          {/* Section 3.2 */}
          <Text style={styles.sectionTitle}>
            3.2. Công nghệ tái chế pin và tiềm năng phát triển 🔬📈
          </Text>
          <Text style={styles.text}>
            - Công nghệ tái chế pin đã và đang được cải tiến, bao gồm:
            {'\n'}+ Pyrometallurgy (Luyện kim nhiệt) Sử dụng nhiệt độ cao để tách các kim loại như cobalt, niken và đồng. Mặc dù hiệu quả, phương pháp này tiêu tốn nhiều năng lượng. 🌡️⚡
            {'\n'}+ Hydrometallurgy (Luyện kim thủy) Dùng dung dịch hóa học để chiết xuất kim loại từ pin, giảm thiểu khí thải độc hại so với phương pháp nhiệt. 🧪💧
            {'\n'}+ Direct Recycling (Tái chế trực tiếp) Thu hồi và tái sử dụng các thành phần pin như cathode và anode mà không cần phân tách hoàn toàn, giúp tiết kiệm chi phí và bảo toàn hiệu suất của vật liệu. Tiềm năng phát triển của công nghệ tái chế rất lớn, đặc biệt trong bối cảnh nhu cầu pin tăng cao để đáp ứng sự phát triển của xe điện và các thiết bị lưu trữ năng lượng. 🚀🌟
          </Text>

          {/* Section 3.3 */}
          <Text style={styles.sectionTitle}>
            3.3. So sánh hiệu quả giữa xử lý và tái chế pin ⚖️
          </Text>
          <Text style={styles.text}>
            - Xử lý Chôn lấp và thiêu hủy thường có chi phí thấp hơn nhưng gây tác động tiêu cực đến môi trường, khó kiểm soát ô nhiễm. 📉❌
            {'\n'}- Tái chế Mặc dù chi phí ban đầu cao hơn, tái chế giúp thu hồi tài nguyên quý giá, giảm sự phụ thuộc vào khai thác nguyên liệu thô và hạn chế lượng rác thải độc hại ra môi trường. ⬆️💚
          </Text>

          {/* Section 3.4 */}
          <Text style={styles.sectionTitle}>
            3.4. Vai trò của tái chế pin trong việc bảo vệ môi trường 🌳🌍
          </Text>
          <Text style={styles.text}>
            - Tái chế pin đóng vai trò quan trọng trong việc bảo vệ môi trường:
            {'\n'}+ Giảm ô nhiễm Hạn chế việc chôn lấp hoặc thiêu hủy, giảm rò rỉ chất độc hại ra môi trường. ⬇️🧪
            {'\n'}+ Bảo tồn tài nguyên Thu hồi kim loại hiếm như lithium, cobalt và niken, giảm nhu cầu khai thác nguyên liệu thô. 💎♻️
            {'\n'}+ Giảm phát thải Tái chế sử dụng ít năng lượng hơn so với khai thác nguyên liệu mới, giảm khí thải nhà kính và tiết kiệm năng lượng. 🌬️💡
            {'\n'}+ Hỗ trợ nền kinh tế tuần hoàn Tạo ra chu trình tái sử dụng bền vững, giảm thiểu lãng phí và thúc đẩy phát triển kinh tế xanh. 🔄🌱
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