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
            <Text style={styles.labelText}>PHẦN 4: GIẢI PHÁP GIẢM THIỂU TÁC ĐỘNG CỦA PIN ĐIỆN</Text>
          </View>

          {/* Section 4.1 */}
          <Text style={styles.sectionTitle}>
            4.1. Sử dụng pin hiệu quả và tiết kiệm năng lượng 💡
          </Text>
          <Text style={styles.text}>
            - Tối ưu hóa việc sử dụng pin Khuyến khích người tiêu dùng lựa chọn các sản phẩm tiết kiệm năng lượng, sử dụng pin lâu dài và hiệu quả. Các sản phẩm này giúp giảm tần suất thay thế pin, từ đó giảm lượng pin cũ phải xử lý. 📈
            {'\n'}- Công nghệ sạc nhanh và thông minh Phát triển các hệ thống sạc thông minh giúp tiết kiệm điện năng và kéo dài tuổi thọ của pin. ⚡🧠
            {'\n'}- Thiết kế và lựa chọn pin Đưa ra các khuyến nghị về việc lựa chọn pin có hiệu suất cao, bền bỉ và ít ảnh hưởng đến môi trường, ví dụ như pin lithium-ion thay vì các loại pin kém hiệu quả. 🔋✨
          </Text>

          {/* Section 4.2 */}
          <Text style={styles.sectionTitle}>
            4.2. Phát triển công nghệ sản xuất pin thân thiện với môi trường 🌱
          </Text>
          <Text style={styles.text}>
            - Nghiên cứu và phát triển công nghệ sản xuất pin mới Tìm kiếm các nguyên liệu thay thế trong sản xuất pin để giảm bớt tác động tiêu cực đến môi trường, như pin từ các vật liệu có thể tái chế hoặc phân hủy sinh học. 🔬🌿
            {'\n'}- Giảm sự phụ thuộc vào kim loại hiếm Thúc đẩy nghiên cứu công nghệ giúp giảm sự sử dụng các kim loại quý hiếm như cobalt và lithium, và thay thế chúng bằng các vật liệu phổ biến và ít gây hại. 🌍⬇️
            {'\n'}- Khuyến khích tái chế và tái sử dụng Tạo ra các quy trình tái chế pin hiệu quả, giúp giảm thiểu chất thải và tái sử dụng các vật liệu có giá trị từ pin cũ. 🔄💖
          </Text>

          {/* Section 4.3 */}
          <Text style={styles.sectionTitle}>
            4.3. Xây dựng ý thức cộng đồng về việc thu gom và xử lý pin cũ 🗣️🗑️
          </Text>
          <Text style={styles.text}>
            - Chương trình giáo dục cộng đồng Tổ chức các chiến dịch tuyên truyền về tác hại của việc vứt bỏ pin không đúng cách và lợi ích của việc thu gom, tái chế pin cũ. Cung cấp thông tin về các địa điểm thu gom pin tại các siêu thị, cửa hàng hoặc tổ chức phi lợi nhuận. 📣🧑‍🤝‍🧑
            {'\n'}- Khuyến khích việc sử dụng các điểm thu gom pin Cung cấp các thùng thu gom pin tại các điểm công cộng, giúp người dân dễ dàng tham gia vào việc xử lý pin đúng cách. 📍♻️
            {'\n'}- Khuyến khích tái sử dụng pin Hướng dẫn người dân cách tái sử dụng pin cũ trước khi vứt bỏ, đặc biệt là các loại pin có thể phục hồi. 🛠️ reuse
          </Text>

          {/* Section 4.4 */}
          <Text style={styles.sectionTitle}>
            4.4. Các chính sách và quy định pháp lý liên quan đến quản lý pin điện 📜⚖️
          </Text>
          <Text style={styles.text}>
            -Chính sách thu hồi và tái chế pin Xây dựng các quy định yêu cầu các nhà sản xuất pin chịu trách nhiệm thu hồi và tái chế pin sau khi sử dụng, có thể áp dụng mô hình “Trách nhiệm của nhà sản xuất” (EPR - Extended Producer Responsibility). 🏭➡️♻️
            {'\n'}- Cải thiện hệ thống quản lý chất thải Tạo ra các cơ chế thu gom, xử lý và tái chế pin cũ hiệu quả hơn, có thể áp dụng các biện pháp khuyến khích tái chế như trợ cấp tài chính cho các doanh nghiệp thu gom. 💲📈
            {'\n'}- Khung pháp lý về bảo vệ môi trường Cập nhật các luật, quy định về bảo vệ môi trường, yêu cầu các công ty sản xuất pin phải tuân thủ các tiêu chuẩn bảo vệ sức khỏe con người và môi trường trong suốt vòng đời của pin. 🛡️💚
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