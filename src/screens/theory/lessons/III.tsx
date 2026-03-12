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
        {/* III */}
            <View style={styles.card}>
      <View style={styles.label}>
        <Text style={styles.labelText}>III. THẾ ĐIỆN CỰC</Text>
      </View>

      <Text style={styles.text}>
        ⚡ <Text style={{ fontWeight: 'bold' }}>Thế điện cực</Text> là hiệu thế cân bằng sinh ra giữa bề mặt kim loại và dung dịch muối của kim loại đó.
        {"\n\n"}
        📐 Điện cực so sánh chuẩn quốc tế là điện cực hydro tiêu chuẩn, có:
        {"\n"} - Áp suất khí H₂ = 1 atm
        {"\n"} - Nồng độ H⁺ = 1M
      </Text>

      <Image
        source={require('../../../assets/images/III-(1).jpg')}
        style={styles.image}
      />
      <Text style={[styles.text, { fontStyle: 'italic', textAlign: 'center' }]}>
        Hình 1: Điện cực hydrogen tiêu chuẩn
      </Text>

      <Text style={styles.text}>
        🔍 Để đo thế điện cực của một điện cực bất kỳ, người ta ghép nó với điện cực hydro chuẩn để tạo thành pin điện.
        {"\n\n"}
        ➤ <Text style={{ fontWeight: 'bold' }}>Thế điện cực tiêu chuẩn</Text> của một cặp oxi hóa – khử là:
        {"\n"}   - Sức điện động của pin giữa cặp đó và điện cực H₂ chuẩn.
        {"\n"}   - Càng lớn thì chất khử càng yếu, chất oxi hóa càng mạnh.
      </Text>

      <Text style={styles.text}>
        📘 <Text style={{ fontWeight: 'bold' }}>VD1</Text>: Sức điện động của pin bạc – hydrogen:
      </Text>
      <Image
        source={require('../../../assets/images/III-(2).jpg')}
        style={styles.image}
      />
      <Text style={[styles.text, { fontStyle: 'italic', textAlign: 'center' }]}>
        Hình 2: Pin điện Ag – H₂
      </Text>

      <Text style={styles.text}>
        📘 <Text style={{ fontWeight: 'bold' }}>VD2</Text>: Sức điện động của pin đồng – hydrogen:
        {"\n"}   Pt(s) | H₂ (1 atm) | H⁺ (1M) || Cu²⁺ (1M) | Cu(s)
      </Text>
      <Image
        source={require('../../../assets/images/III-(3).jpg')}
        style={[styles.image, { height: 280 }]}
      />
      <Text style={[styles.text, { fontStyle: 'italic', textAlign: 'center' }]}>
        Hình 3: Pin điện Cu – H₂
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
image: {
  width: '100%',
  height: 200,
  borderRadius: 12,
  marginTop: 16,
  resizeMode: 'contain',
},

});
