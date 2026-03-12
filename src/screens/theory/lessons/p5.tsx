import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  lythuyetpindien: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function BatteryInnovationScreen() {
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
            <Text style={styles.labelText}>PHẦN 5: ỨNG DỤNG THỰC TẾ VÀ DỰ ÁN ĐỔI MỚI SÁNG TẠO</Text>
          </View>

          {/* Section 5.1 */}
          <Text style={styles.sectionTitle}>
            5.1. Mô hình thu gom pin cũ đổi quà tặng và cây xanh 🎁🌳
          </Text>
          <Text style={styles.text}>
            -Mô hình đổi quà tặng Tạo ra một hệ thống thu gom pin cũ với các điểm thu gom tại các khu vực công cộng như siêu thị, trường học, khu dân cư và trung tâm thương mại. Người tham gia thu gom pin cũ sẽ nhận được các phần quà như sản phẩm tái chế, các vật dụng thân thiện với môi trường hoặc các phiếu quà tặng từ các đối tác liên kết. 🛍️
            {'\n'}{'\n'}- Mô hình đổi cây xanh Cùng với việc thu gom pin cũ, mô hình này sẽ khuyến khích người dân đổi pin lấy cây xanh hoặc các vật phẩm giúp bảo vệ môi trường. Chương trình có thể kết hợp với các chiến dịch trồng cây trong cộng đồng, góp phần cải thiện chất lượng không khí và giảm tác động tiêu cực của pin đối với môi trường. 🌲♻️
            {'\n'}{'\n'}- Hệ thống quản lý và đo lường Xây dựng một hệ thống quản lý để theo dõi số lượng pin thu gom và tính toán các lợi ích từ việc tái chế, cũng như đảm bảo rằng các sản phẩm và cây xanh được cung cấp cho người tham gia theo đúng quy định. 📊✅
          </Text>

          {/* Section 5.2 */}
          <Text style={styles.sectionTitle}>
            5.2. Nghiên cứu thay thế pin lithium bằng các công nghệ mới thân thiện hơn 🧪💡
          </Text>
          <Text style={styles.text}>
            - Pin sodium-ion (Na-ion) Nghiên cứu và phát triển pin sodium-ion như một giải pháp thay thế tiềm năng cho pin lithium-ion. Pin sodium-ion sử dụng natri thay vì lithium, có nguồn tài nguyên phong phú hơn và ít tác động đến môi trường. Các dự án nghiên cứu và sản xuất pin sodium-ion có thể giảm bớt sự phụ thuộc vào các nguyên liệu hiếm và tăng tính bền vững cho ngành công nghiệp pin. 🧂➡️🔋
            {'\n'}{'\n'}- Pin từ vật liệu sinh học Các nghiên cứu trong lĩnh vực pin sinh học hoặc pin hữu cơ sử dụng vật liệu tái tạo, dễ phân hủy có thể giúp thay thế pin lithium trong tương lai. Công nghệ này có tiềm năng giảm thiểu tác động tiêu cực đến môi trường vì vật liệu trong pin có thể phân hủy sinh học và tái sử dụng dễ dàng hơn. 🌿🌍
            {'\n'}{'\n'}- Pin thể rắn (solid-state battery) Công nghệ pin thể rắn có thể giúp cải thiện hiệu suất và độ an toàn của pin, đồng thời giảm thiểu việc sử dụng các vật liệu độc hại. Nghiên cứu và triển khai công nghệ này có thể là bước tiến quan trọng trong việc thay thế pin lithium hiện tại. 🛡️⚡
          </Text>

          {/* Section 5.3 */}
          <Text style={styles.sectionTitle}>
            5.3. Dự án giáo dục cộng đồng về tác động của pin đến môi trường 🧑‍🏫📢
          </Text>
          <Text style={styles.text}>
            - Chiến dịch truyền thông nâng cao nhận thức Tổ chức các chiến dịch giáo dục cộng đồng về tác động môi trường của pin, đặc biệt là các loại pin dùng một lần, thông qua các phương tiện truyền thông như báo chí, mạng xã hội, và các sự kiện cộng đồng. Các chiến dịch này có thể giúp người dân hiểu rõ hơn về cách sử dụng, thu gom và xử lý pin một cách an toàn và hiệu quả. 📣📱
            {'\n'}{'\n'}- Chương trình giáo dục tại trường học Triển khai các chương trình giáo dục tại các trường học để nâng cao nhận thức về bảo vệ môi trường, đặc biệt là đối với học sinh, sinh viên, là đối tượng dễ tiếp thu và có khả năng lan tỏa thông tin. Các bài giảng có thể bao gồm các chủ đề như tác động của pin đối với môi trường, tầm quan trọng của tái chế pin và các cách thức thu gom pin an toàn. 🏫📚
            {'\n'}{'\n'}- Hợp tác với các tổ chức môi trường Tạo sự hợp tác giữa các tổ chức bảo vệ môi trường, các cơ quan chính phủ và doanh nghiệp để phát triển các chương trình giáo dục cộng đồng, cung cấp tài liệu, tổ chức các buổi hội thảo, hội nghị về vấn đề quản lý và tái chế pin. 🤝🌐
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