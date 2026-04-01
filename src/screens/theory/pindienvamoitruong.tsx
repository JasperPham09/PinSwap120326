import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

type LearningStackParamList = {
  lythuyetpindien: undefined;
  Theory: undefined;
  I: undefined;
  II: undefined;
  III: undefined;
  IV: undefined;
  V: undefined;
  pindienvamoitruong: undefined;
  p1: undefined;
  p2: undefined;
  p3: undefined;
  p4: undefined;
  p5: undefined;
};

type NavigationProp = StackNavigationProp<LearningStackParamList>;

export default function LearningScreen() {
  const navigation = useNavigation<NavigationProp>();

  const sections = [
    { title: 'Phần 1: Tổng quan về pin điện', screen: 'p1' },
    { title: 'Phần 2: Tác động của pin điện đến môi trường', screen: 'p2' },  
    { title: 'Phần 3: Xử lý và tái chế pin điện', screen: 'p3' },
    { title: 'Phần 4: Giải pháp giảm thiểu tác động của pin điện', screen: 'p4' },
    { title: 'Phần 5: Ứng dụng thực tế và các dự án đổi mới sáng tạo', screen: 'p5' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PIN ĐIỆN VÀ MÔI TRƯỜNG</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Image */}
        <View style={styles.imageContainer}>
          <Image
            source={require('../../assets/images/pindienvamoitruong.png')}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        {/* Sections */}
        {sections.map((section, index) => (
          <TouchableOpacity key={index} onPress={() => navigation.navigate(section.screen as any)}>
            <View style={styles.card}>
              <Ionicons name="journal-outline" size={30} color="#2e7d32" style={styles.icon} />
              <Text style={styles.text1}>{section.title}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#edf2cc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2e7d32',
    padding: 16,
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
    gap: 16,
    paddingBottom: 40,
  },
  imageContainer: {
    borderRadius: 2,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  image: {
    width: screenWidth - 32,
    height: 255,
    borderRadius: 2,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d4f1e3',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  icon: {
    marginRight: 12,
  },
  text1: {
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1,
    color: '#2e7d32',
  },
});
