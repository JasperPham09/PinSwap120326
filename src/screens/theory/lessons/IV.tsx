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
        {/* IV */}
        <View style={styles.card}>
  <View style={styles.label}>
    <Text style={styles.labelText}>IV. DÃY ĐIỆN HÓA</Text>
  </View>

  {/* 1. Dãy điện hóa của kim loại */}
  <Text style={styles.sectionTitle}>📌 1. Dãy điện hóa của kim loại</Text>
  <Text style={styles.text}>
    - Nguyên tắc sắp xếp từ trái sang phải:
    {"\n"}   + Tính khử kim loại giảm{"\n"}   + Tính oxi hóa ion kim loại tăng
  </Text>

  <Image
    source={require('../../../assets/images/oxhiontang.png')}
    style={styles.image}
  />
  <Image
    source={require('../../../assets/images/khuklgiam.png')}
    style={styles.image}
  />

  <Text style={[styles.sectionTitle, { marginTop: 20 }]}>🧠 Mẹo ghi nhớ:</Text>
  <Text style={[styles.text, { fontStyle: 'italic', textAlign: 'center' }]}>
    Khi Cần Nàng May Áo Záp Cô Phải Nhớ Sang Phố Hỏi Chú Hai Hiệu Á Phi Âu
  </Text>

  {/* 2. Ý nghĩa */}
  <Text style={styles.sectionTitle}>📈 2. Ý nghĩa của dãy điện hóa</Text>
  <Text style={styles.text}>
    - Dự đoán chiều phản ứng giữa hai cặp oxi hóa - khử theo quy tắc:
    {"\n"}   ➤ Chất oxi hóa mạnh sẽ oxi hóa chất khử mạnh → sinh ra chất oxi hóa yếu + chất khử yếu.
  </Text>
  <Text style={styles.text}>
    - Chiều phản ứng:
    {"\n"}   OXHmạnh + KHmạnh {"--->"} KHyếu + OXHyếu{"\n"}   (⚠️ Quy tắc Alpha)
  </Text>

  <Image
    source={require('../../../assets/images/quytaca.png')}
    style={[styles.image, { height: 110 }]}
  />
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
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 12,
    marginBottom: 6,
    color: '#2e7d32',
  },
  image: {
  width: '100%',
  height: 36,
  marginTop: 10,
  borderRadius: 10,
  resizeMode: 'contain',
},
});
