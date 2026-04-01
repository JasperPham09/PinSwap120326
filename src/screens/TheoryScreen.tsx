import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  // Pressable,
} from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Entypo from 'react-native-vector-icons/Entypo'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { LearningStackParamList } from '../@types/types'

type NavigationProp = NativeStackNavigationProp<LearningStackParamList, 'TheoryScreen'>

export default function TheoryScreen() {
  const navigation = useNavigation<NavigationProp>()

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LÝ THUYẾT</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.grid}>
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("lythuyetpindien")}>
            <Ionicons name="book-outline" size={36} color="#2e7d32" />
            <Text style={styles.text}>Lý Thuyết Pin Điện</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("pindienvamoitruong")}>
            <Ionicons name="battery-dead" size={36} color="#2e7d32" />
            <Text style={styles.text}>Pin Điện Và Môi Trường</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("thuhoixulypincu")}>
            <Ionicons name="construct-outline" size={36} color="#2e7d32" />
            <Text style={styles.text}>Thu Hồi Và Xử Lý Pin Cũ</Text>
          </TouchableOpacity>

          {/* <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("daienhoa")}>
            <Entypo name="bar-graph" size={36} color="#2e7d32" />
            <Text style={styles.text}>Dãy điện hóa</Text>
          </TouchableOpacity> */}
        </View>
      </ScrollView>
    </View>
  )
}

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
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
  card: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 16,
  },
  text: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#2e7d32',
    textAlign: 'center',
  },
})
