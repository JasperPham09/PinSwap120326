import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  // Dimensions,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import type { StackNavigationProp } from '@react-navigation/stack'
import type { ProfileStackParamList } from '../navigation/ProfileNavigator'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { Picker } from '@react-native-picker/picker'

const RequestScreen = () => {
  const navigation = useNavigation<StackNavigationProp<ProfileStackParamList, 'RequestScreen'>>()

  const [fullName, setFullName] = useState('')
  const [contactInfo, setContactInfo] = useState('')
  const [pinCount, setPinCount] = useState('')
  const [pinType, setPinType] = useState('')
  const [address, setAddress] = useState('')
  const [timeSlot, setTimeSlot] = useState('')
  const [focusedInput, setFocusedInput] = useState('')

  const timeSlots = ['8:00-11:00', '14:00-17:00']

  const handleSubmit = () => {
    if (!fullName || !contactInfo || !pinCount || !address || !timeSlot) {
      Alert.alert('Lỗi', 'Vui lòng điền đầy đủ thông tin!')
      return
    }

    navigation.navigate('ConfirmScreen', {
      fullName,
      contactInfo,
      pinCount,
      pinType,
      address,
      timeSlot,
    })
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.header}>Yêu cầu thu gom pin</Text>

        {/* Full name */}
        <View style={[styles.inputGroup, focusedInput === 'fullName' && styles.focused]}>
          <Text style={styles.label}>Họ tên của bạn</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Nhập họ tên"
            placeholderTextColor="#999"
            maxLength={50}
            onFocus={() => setFocusedInput('fullName')}
            onBlur={() => setFocusedInput('')}
          />
        </View>

        {/* Contact info */}
        <View style={[styles.inputGroup, focusedInput === 'contact' && styles.focused]}>
          <Text style={styles.label}>Thông tin liên hệ</Text>
          <TextInput
            style={styles.input}
            value={contactInfo}
            onChangeText={setContactInfo}
            placeholder="Nhập email hoặc số điện thoại"
            placeholderTextColor="#999"
            maxLength={100}
            onFocus={() => setFocusedInput('contact')}
            onBlur={() => setFocusedInput('')}
          />
        </View>

        {/* Pin count */}
        <View style={[styles.inputGroup, focusedInput === 'count' && styles.focused]}>
          <Text style={styles.label}>Bạn có bao nhiêu pin cũ?</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={pinCount}
            onChangeText={setPinCount}
            placeholder="Nhập số lượng pin"
            placeholderTextColor="#999"
            maxLength={4}
            onFocus={() => setFocusedInput('count')}
            onBlur={() => setFocusedInput('')}
          />
        </View>

        {/* Pin type */}
        <View style={[styles.inputGroup, focusedInput === 'type' && styles.focused]}>
          <Text style={styles.label}>Những loại pin bạn có?</Text>
          <TextInput
            style={styles.input}
            value={pinType}
            onChangeText={setPinType}
            placeholder="Nhập loại pin (nếu có)"
            placeholderTextColor="#999"
            maxLength={100}
            onFocus={() => setFocusedInput('type')}
            onBlur={() => setFocusedInput('')}
          />
        </View>

        {/* Address */}
        <View style={[styles.inputGroup, focusedInput === 'address' && styles.focused]}>
          <Text style={styles.label}>Địa chỉ của bạn</Text>
          <TextInput
            style={styles.input}
            value={address}
            onChangeText={setAddress}
            placeholder="Nhập địa chỉ cụ thể"
            placeholderTextColor="#999"
            onFocus={() => setFocusedInput('address')}
            onBlur={() => setFocusedInput('')}
          />
          <TouchableOpacity onPress={() => (navigation as any).navigate('MapScreen')}>
            <Icon name="location-on" size={20} color="#4CAF50" style={styles.locationIcon} />
          </TouchableOpacity>
        </View>

        {/* Time slot */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Khung giờ thu gom</Text>
          <View style={styles.pickerWrapper}>
            <Text style={styles.pickerLabel}>
              {timeSlot ? `🕒 ${timeSlot}` : '🕒 Chưa chọn khung giờ'}
            </Text>
            <Picker
              selectedValue={timeSlot}
              onValueChange={setTimeSlot}
              style={styles.picker}
            >
              <Picker.Item label="Chọn khung giờ" value="" />
              {timeSlots.map((slot) => (
                <Picker.Item key={slot} label={slot} value={slot} />
              ))}
            </Picker>
          </View>
          <Text style={styles.note}>Vui lòng chọn giờ gần nhất để tiện sắp xếp</Text>
        </View>

        {/* Submit */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Icon name="send" size={20} color="#FFF" />
            <Text style={styles.submitText}>Gửi yêu cầu</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 30,
    backgroundColor: '#F1F8E9',
  },
  container: {
    padding: 16,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#2E7D32',
    backgroundColor: '#C8E6C9',
    borderRadius: 30,
    paddingVertical: 10,
  },
  inputGroup: {
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    elevation: 1,
  },
  focused: {
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#C8E6C9',
    borderRadius: 6,
    padding: 8,
    fontSize: 14,
    backgroundColor: '#FAFAFA',
  },
  locationIcon: {
    position: 'absolute',
    right: 10,
    top: 40,
    backgroundColor: '#E8F5E9',
    padding: 4,
    borderRadius: 20,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#C8E6C9',
    borderRadius: 6,
    backgroundColor: '#FFF',
    marginTop: 6,
    overflow: 'hidden',
  },
  pickerLabel: {
    padding: 10,
    fontSize: 14,
    color: '#555',
  },
  picker: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0,
  },
  note: {
    fontSize: 12,
    color: '#757575',
    marginTop: 6,
    fontStyle: 'italic',
  },
  footer: {
    marginTop: 20,
    alignItems: 'center',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#2E7D32',
    borderRadius: 8,
    elevation: 3,
  },
  submitText: {
    color: '#FFFFFF',
    marginLeft: 8,
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
})

export default RequestScreen
