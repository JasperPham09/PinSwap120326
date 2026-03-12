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
    <View style={styles.card}>
      <View style={styles.label}>
        <Text style={styles.labelText}>I. CẶP OXI HÓA – KHỬ</Text>
      </View>

      <Text style={styles.text}>
        • Cặp oxi hóa khử là tập hợp gồm hai chất, chất oxi hóa và chất khử tương ứng (liên hợp), trong đó chất oxi hóa đặt trước, chất khử đặt sau và cách nhau bằng dấu gạch dọc (Ox/Kh).
        {"\n\n"}
        👉 Ví dụ: Fe²⁺/Fe, Ag⁺/Ag, Al³⁺/Al, 2H⁺/H₂, Cl₂/2Cl⁻, Fe³⁺/Fe²⁺, Cu²⁺/Cu.
        {"\n\n"}
        • Trong một cặp oxi hóa – khử thì tính oxi hóa và khử có quan hệ ngược nhau:
        {"\n"}
        ➤ Nếu chất oxi hóa rất mạnh → chất khử tương ứng yếu.{"\n"}
        ➤ Nếu chất khử mạnh → chất oxi hóa tương ứng yếu.
        {"\n\n"}
        🔎 Ví dụ:{"\n"}
        - Với cặp K⁺/K: K có tính khử mạnh ⇒ K⁺ có tính oxi hóa yếu.{"\n"}
        - Với cặp Au³⁺/Au: Au khử yếu ⇒ Au³⁺ là chất oxi hóa rất mạnh.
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
});
