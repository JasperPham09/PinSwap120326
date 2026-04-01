import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

type LearningStackParamList = {
  I: undefined;
  II: undefined;
  III: undefined;
  IV: undefined;
  V: undefined;
};

type NavigationProp = StackNavigationProp<LearningStackParamList>;

const items = [
  { title: 'I. Cặp oxi hóa – khử', screen: 'I', icon: 'open-outline' },
  { title: 'II. Điện cực', screen: 'II', icon: 'flash-outline' },
  { title: 'III. Thế điện cực', screen: 'III', icon: 'speedometer-outline' },
  { title: 'VI. Dãy điện hóa', screen: 'IV', icon: 'list' },
  { title: 'V. Nguyên tố điện hóa', screen: 'V', icon: 'flask-outline' },
];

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

      <ScrollView contentContainerStyle={styles.gridContainer}>
        {items.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => navigation.navigate(item.screen as any)}
          >
            <Ionicons name={item.icon as any} size={36} color="#2e7d32" style={styles.icon} />
            <Text style={styles.cardText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const numColumns = 2;
const screenWidth = Dimensions.get('window').width;
const cardWidth = (screenWidth - 48) / numColumns;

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
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    justifyContent: 'space-between',
  },
  card: {
    width: cardWidth,
    height: 130,
    backgroundColor: '#e6f4ea',
    borderRadius: 14,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  icon: {
    marginBottom: 12,
  },
  cardText: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    color: '#2e7d32',
  },
});
