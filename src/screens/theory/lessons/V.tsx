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
        <Text style={styles.headerTitle}>LÝ THUYẾT PIN ĐIỆN</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* V */}
                <View style={styles.card}>
        <View style={styles.label}>
            <Text style={styles.labelText}>V. NGUYÊN TỐ ĐIỆN HÓA</Text>
        </View>

        <Text style={styles.text}>
            🔋 Nguyên tố điện hóa (hay pin Galvanic) là hệ điện hóa chuyển đổi năng lượng hóa học thành điện năng.
            {"\n"}⚙️ Gồm hai điện cực kim loại trong dung dịch điện phân.
        </Text>

        <Text style={styles.text}>🧪 VD1: Pin kẽm – đồng</Text>
        <Image source={require('../../../assets/images/V-(1).png')} style={styles.image} />

        <Text style={styles.text}>
            ➖ Điện cực Zn (anode): Zn → Zn²⁺ + 2e {"\n"}
            ➕ Điện cực Cu (cathode): Cu²⁺ + 2e → Cu {"\n"}
            🔁 Phản ứng tổng: Zn + Cu²⁺ → Zn²⁺ + Cu {"\n"}
            📋 Sơ đồ pin: (-)Zn | ZnSO₄ || CuSO₄ | Cu(+)
        </Text>

        <Text style={styles.text}>
            📏 E (sức điện động) {">"} 0 → phản ứng xảy ra theo chiều thuận (tự phát){"\n"}
            E {"<"} 0 → phản ứng nghịch
        </Text>

        <Text style={[styles.text, { fontWeight: 'bold' }]}>📈 Sức điện động chuẩn:</Text>
        <View style={styles.row}>
            <Image source={require('../../../assets/images/V-(2).png')} style={styles.smallImage} />
            <Image source={require('../../../assets/images/V-(3).png')} style={styles.smallImage} />
        </View>
        <Image source={require('../../../assets/images/V-(4).png')} style={styles.image} />

        <Text style={styles.text}>🔍 VD1: Sức điện động chuẩn của pin kẽm – đồng</Text>
        <Image source={require('../../../assets/images/V-(5).png')} style={styles.thinImage} />

        <Text style={styles.text}>🔍 Sức điện động chuẩn của pin magnesium - kẽm</Text>
        <Image source={require('../../../assets/images/V-(6).png')} style={styles.thinImage} />

        <Text style={styles.text}>🔍 VD2:</Text>
        <Image source={require('../../../assets/images/V-(7).png')} style={styles.thinImage} />

        <Text style={styles.text}>🧠 Câu hỏi: Phản ứng có tự xảy ra không (điều kiện chuẩn)?</Text>
        <Image source={require('../../../assets/images/V-(8).png')} style={styles.thinImage} />

        <Text style={[styles.text, { fontWeight: 'bold' }]}>📘 Hướng dẫn giải:</Text>
        <Image source={require('../../../assets/images/V-(9).png')} style={styles.image} />

        <Text style={styles.text}>🔍 VD3: Pin gồm 2 bán phản ứng sau:</Text>
        <Image source={require('../../../assets/images/V-(10).png')} style={styles.image} />
        <Text style={[styles.text, { fontWeight: 'bold' }]}>📘 Hướng dẫn tính E₀ pin:</Text>
        <Image source={require('../../../assets/images/V-(11).png')} style={styles.thinImage} />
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
