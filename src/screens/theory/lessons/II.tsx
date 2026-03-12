import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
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
        {/* II */}
        <View style={styles.card}>
            <View style={styles.label}>
                <Text style={styles.labelText}>II. ĐIỆN CỰC</Text>
            </View>

            <Text style={styles.text}>
                ⚡ <Text style={{ fontWeight: 'bold' }}>Điện cực</Text> là hệ gồm một tấm kim loại nhúng trong dung dịch một muối của chính kim loại đó.
                {"\n\n"}
                ➤ <Text style={{ fontStyle: 'italic' }}>Sơ đồ điện cực</Text>: Mⁿ⁺ | M{"\n"}
                ➤ <Text style={{ fontStyle: 'italic' }}>Phản ứng tại điện cực</Text>: Mⁿ⁺ + ne⁻ → M
                {"\n\n"}
                🔎 <Text style={{ fontWeight: 'bold' }}>Ví dụ:</Text>{"\n"}
                - Một thanh kẽm tiếp xúc với dung dịch ZnSO₄.{"\n"}
                • Sơ đồ điện cực: Zn²⁺ | Zn{"\n"}
                • Phản ứng điện cực: Zn²⁺ + 2e⁻ → Zn
            </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  iconBottomRight: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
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
});
