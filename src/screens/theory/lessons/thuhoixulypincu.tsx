import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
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
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>THU HỒI VÀ XỬ LÝ PIN CŨ</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* I. Tái chế pin */}
        <View style={styles.card}>
          <Text style={styles.text}>♻️ <Text style={{ fontWeight: 'bold' }}>I. CÁC LOẠI PIN VÀ LÝ DO PHẢI TÁI CHẾ</Text></Text>
          <Text style={styles.text}>
            Các loại pin thường chứa kim loại nặng như Li, Co, Ni, Pb, Cd, cùng với dung môi hữu cơ có thể gây ô nhiễm môi trường và nguy cơ sức khỏe nếu chôn lấp hoặc đốt không đúng cách.{"\n"}
            {"\n"}Pin và module PV đã qua sử dụng cần được xử lý theo quy trình an toàn để:
            {"\n"}• Đảm bảo hết năng lượng bên trong (tránh nguy cơ chập cháy, phóng điện)
            {"\n"}• Phân tách vật liệu theo loại: kim loại (Co, Li, Ni…), nhựa, dung môi, kính…
            {"\n"}• Áp dụng phương pháp tái chế phù hợp (pyro, hydro, direct, cơ-sinh)
            {"\n"}• Hướng tới nền kinh tế tuần hoàn, tiết kiệm tài nguyên, hạn chế khai thác mới.
            {"\n"}
          </Text>

          <Text style={styles.text}>⚙️ <Text style={{ fontWeight: 'bold' }}>II. QUY TRÌNH TÁI CHẾ PIN LI ION VÀ CÁC PIN SẠC</Text></Text>
          <Text style={styles.text}>
            1. Bước chuẩn bị – an toàn và tách rời:{"\n"}
            • Phóng điện hoàn toàn bằng dung dịch NaOH/NaCl.{"\n"}
            • Tháo rời module pin, lớp nhôm, đồng, vỏ nhựa, separator...{"\n\n"}
            2. Xử lý cơ học:{"\n"}
            • Nghiền, sàng rung, phân loại từ tính, khí hoặc trọng lực.{"\n"}
            • Dùng siêu âm để tách “black mass”.{"\n\n"}
            3. Phương pháp phục hồi vật liệu:{"\n"}
            • Pyrometallurgy: xử lý nhiệt cao, tách kim loại nhưng phát thải cao.{"\n"}
            • Hydrometallurgy: ngâm acid H₂SO₄ + H₂O₂ để tách kim loại, hiệu suất cao.{"\n"}
            • Direct recycling: giữ nguyên cấu trúc cathode để tái dùng.{"\n\n"}
            4. 6 bước phổ biến theo hydrometallurgy:{"\n"}
            • Discharge → Dismantling → Heat → Crushing → Leaching → Precipitation.{"\n\n"}
            5. Phát triển mới:{"\n"}
            • Lò năng lượng mặt trời pyrolysis/carbo-reduction.{"\n"}
            • Tự động hóa robot tháo rời pin.{"\n"}
          </Text>

          <Text style={styles.text}>🔆 <Text style={{ fontWeight: 'bold' }}>III. TÁI CHẾ PIN NĂNG LƯỢNG MẶT TRỜI (PV MODULE)</Text></Text>
          <Text style={styles.text}>
            • Tháo khung nhôm, dây, tách kính, silicon wafer.{"\n"}
            • Dùng cơ – hoá hoặc nhiệt – hoá để tách kim loại.{"\n"}
            • Công nghệ xanh: tối ưu cơ học, giảm hóa chất.{"\n"}
          </Text>

          <Text style={styles.text}>📊 <Text style={{ fontWeight: 'bold' }}>IV. TỔNG HỢP QUY TRÌNH ÁP DỤNG CHUNG</Text></Text>
          <Text style={styles.text}>
            • Pin khô/NiCd/NiMH/Chì: thu gom → phóng điện → tách cơ học → lọc hoá học → thu hồi.{"\n"}
            • Pin Li-ion: Discharge → Dismantle → Crush → Pyro/Hydro/Direct.{"\n"}
            • Pin PV: Dismantle → Mechanical → Hóa học nếu cần.{"\n"}
          </Text>

          <Text style={styles.text}>📚 <Text style={{ fontWeight: 'bold' }}>V. TÀI LIỆU PDF THAM KHẢO</Text></Text>
          <Text style={styles.text}>
            • A Systematic Review of Battery Recycling Technologies…{"\n"}
            • Recycling of Lithium Batteries—A Review{"\n"}
            • High Volume Battery Recycling…{"\n"}
            • Solar recycling of Li ion batteries{"\n"}
            • End of Life Management of Batteries in the Off Grid Solar Sector
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f6e9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2e7d32',
    padding: 16,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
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
    gap: 24,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    paddingTop: 30,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
    position: 'relative',
    marginTop: 20,
  },
  label: {
    position: 'absolute',
    top: -16,
    alignSelf: 'center',
    backgroundColor: '#f7d94c',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    zIndex: 1,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 3,
  },
  labelText: {
    fontWeight: 'bold',
    fontSize: 13,
    color: '#333',
  },
  text: {
    fontSize: 15,
    lineHeight: 24,
    color: '#444',
    textAlign: 'justify',
  },
  iconBottomRight: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  row: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  gap: 8,
  marginTop: 10,
},
image: {
  width: '100%',
  height: 160,
  resizeMode: 'contain',
  borderRadius: 12,
  marginTop: 12,
},
smallImage: {
  width: '48%',
  height: 30,
  resizeMode: 'contain',
  borderRadius: 6,
},
thinImage: {
  width: '100%',
  height: 30,
  resizeMode: 'contain',
  borderRadius: 6,
  marginTop: 6,
},

});
