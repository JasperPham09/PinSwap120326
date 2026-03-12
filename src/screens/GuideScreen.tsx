// GuideScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
// import { useNavigation } from '@react-navigation/native';

export default function GuideScreen() {
  // const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Tùy chỉnh thanh trạng thái */}
      {/* <StatusBar barStyle="light-content" backgroundColor="#4a6f43" />  */}

      {/* Header (đã được comment out theo mã gốc của bạn) */}
      {/* <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Hướng dẫn</Text>
      </View> */}

      <ScrollView contentContainerStyle={styles.content}>
        {/* Danh hiệu */}
        <View style={styles.card}>
          <View style={styles.label}>
            <Text style={styles.labelText}>DANH HIỆU</Text>
          </View>
          <Text style={styles.text}>
            {/* Đảm bảo mỗi dòng văn bản đều nằm trong một thành phần Text riêng */}
            <Text><Text style={styles.bulletPoint}>•</Text> Người dùng mới: Người dùng đạt số điểm từ 0-75 điểm.{"\n"}</Text>
            <Text><Text style={styles.bulletPoint}>•</Text> Tân binh xanh: Người dùng đạt số điểm từ 76-125 điểm.{"\n"}</Text>
            <Text><Text style={styles.bulletPoint}>•</Text> Bình nhí thu gom: Người dùng đạt số điểm từ 126-200 điểm.{"\n"}</Text>
            <Text><Text style={styles.bulletPoint}>•</Text> Đội trưởng tái chế: Người dùng đạt số điểm từ 201-350 điểm.{"\n"}</Text>
            <Text><Text style={styles.bulletPoint}>•</Text> Thủ lĩnh môi trường: Người dùng đạt số điểm từ 351-600 điểm.{"\n"}</Text>
            <Text><Text style={styles.bulletPoint}>•</Text> Tướng quân xanh: Người dùng đạt số điểm từ 600 trở lên.</Text>
          </Text>
          <View style={styles.iconBottomRight}>
            <Entypo name="medal" size={30} color="#4a6f43" />
          </View>
        </View>

        {/* Điểm */}
        <View style={styles.card}>
          <View style={styles.label}>
            <Text style={styles.labelText}>ĐIỂM</Text>
          </View>
          <Text style={styles.text}>
            {/* Đảm bảo mỗi dòng văn bản đều nằm trong một thành phần Text riêng */}
            <Text><Text style={styles.bulletPoint}>•</Text> Pin AA/AAA: 1 điểm/cục.{"\n"}</Text>
            <Text><Text style={styles.bulletPoint}>•</Text> Pin đồng hồ hoặc các loại nhỏ khác: 2 điểm/cục.{"\n"}</Text>
            <Text><Text style={styles.bulletPoint}>•</Text> Pin điện thoại/laptop…: 5 điểm/cục.{"\n"}</Text>
            <Text><Text style={styles.bulletPoint}>•</Text> Pin năng lượng lớn (pin xe điện, pin UPS…): 10 điểm/cục.</Text>
          </Text>
          <View style={styles.iconBottomRight}>
            <FontAwesome5 name="battery-full" size={26} color="#4a6f43" />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8', // Màu nền nhẹ nhàng hơn
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4a6f43',
    paddingVertical: 12, // Tăng khoảng đệm theo chiều dọc
    paddingHorizontal: 16,
    shadowColor: '#000', // Thêm bóng đổ cho header
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18, // Tăng kích thước font
    // marginRight: 24, // Bỏ marginRight vì đã có backButton
  },
  content: {
    padding: 20, // Tăng khoảng đệm tổng thể
    gap: 25, // Tăng khoảng cách giữa các thẻ
  },
  card: {
    backgroundColor: '#ffffff', // Nền thẻ trắng
    borderRadius: 15, // Bo tròn nhiều hơn
    padding: 20, // Tăng khoảng đệm bên trong thẻ
    position: 'relative',
    marginTop: 20, // Điều chỉnh marginTop để nhãn không bị che
    shadowColor: '#000', // Bóng đổ cho thẻ
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  label: {
    position: 'absolute',
    top: -18, // Đẩy nhãn lên cao hơn
    alignSelf: 'flex-start', // Căn chỉnh nhãn sang trái
    left: 20, // Điều chỉnh vị trí của nhãn
    backgroundColor: '#f7d94c',
    paddingHorizontal: 18, // Tăng padding ngang
    paddingVertical: 6, // Tăng padding dọc
    borderRadius: 25, // Bo tròn nhiều hơn
    zIndex: 1,
    borderWidth: 2, // Thêm viền cho nhãn
    borderColor: '#e0c03e', // Màu viền
  },
  labelText: {
    fontWeight: 'bold',
    fontSize: 13, // Tăng kích thước font của nhãn
    color: '#333', // Màu chữ đậm hơn
    textTransform: 'uppercase', // Chuyển thành chữ in hoa
  },
  text: {
    marginTop: 20, // Tăng khoảng cách từ nhãn đến nội dung
    fontSize: 15, // Tăng kích thước font của nội dung
    lineHeight: 24, // Tăng chiều cao dòng để dễ đọc hơn
    color: '#333', // Màu chữ đậm hơn
  },
  bulletPoint: {
    fontSize: 18, // Kích thước lớn hơn một chút cho chấm tròn
    lineHeight: 24,
    marginRight: 5, // Khoảng cách giữa chấm tròn và văn bản
    color: '#4a6f43', // Màu xanh cho chấm tròn
    fontWeight: 'bold',
  },
  iconBottomRight: {
    position: 'absolute',
    bottom: 15, // Điều chỉnh vị trí biểu tượng
    right: 15,
    opacity: 0.3, // Làm mờ biểu tượng một chút để không gây phân tâm
  },
});
