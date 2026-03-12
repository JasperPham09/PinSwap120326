import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import originalQuestions from '../docs/questions-quiz.json';
import { useNavigation } from '@react-navigation/native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface Question {
  id: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

function shuffleArray<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

// Nếu muốn hiện đáp án đúng (nhưng không nhầm với đáp án chọn), bật true.
// Nếu chỉ muốn tô màu cho lựa chọn của user (xanh/đỏ), để false.
const SHOW_CORRECT_ANSWER = true;

export default function QuizScreen() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number | undefined }>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 phút
  const navigation = useNavigation();

  useEffect(() => {
    const shuffled = shuffleArray(originalQuestions);
    setQuestions(shuffled);
  }, []);

  const handleSubmit = React.useCallback(
    (auto = false) => {
      if (submitted) return;

      const total = questions.length;
      let correct = 0;
      questions.forEach((q) => {
        if (selectedAnswers[q.id] === q.answer) correct++;
      });
      setSubmitted(true);
      Alert.alert(auto ? '⏰ Hết giờ!' : '🎉 Kết quả', `Bạn trả lời đúng ${correct}/${total} câu.`);
    },
    [submitted, questions, selectedAnswers]
  );

  // countdown
  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, handleSubmit]);

  const handleSelect = (questionId: number, optionIndex: number) => {
    if (!submitted) {
      setSelectedAnswers({ ...selectedAnswers, [questionId]: optionIndex });
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const renderItem = ({ item, index }: { item: Question; index: number }) => {
    const selectedOptionIndex = selectedAnswers[item.id];

    return (
      <View style={styles.card}>
        <Text style={styles.question}>
          {index + 1}. {item.question}
        </Text>

        {item.options.map((opt, idx) => {
          const isChosen = selectedOptionIndex === idx;
          const isCorrectAnswer = item.answer === idx;

          // Default neutral
          let bgColor = '#fff';
          let borderColor = '#ccc';

          if (!submitted) {
            // trước khi nộp: chỉ highlight lựa chọn của user
            if (isChosen) {
              bgColor = '#d0e8ff';
            } else {
              bgColor = '#fff';
            }
          } else {
            // sau khi nộp:
            if (isChosen) {
              // nếu là lựa chọn của user -> xanh hoặc đỏ
              if (isCorrectAnswer) {
                bgColor = '#c8f7c5'; // xanh rõ: chọn đúng
                borderColor = '#2e7d32';
              } else {
                bgColor = '#ffc2c2'; // đỏ: chọn sai
                borderColor = '#c62828';
              }
            } else {
              // không phải lựa chọn của user
              if (SHOW_CORRECT_ANSWER && isCorrectAnswer) {
                // show đáp án đúng nhưng rất nhẹ => nhận biết mà không nhầm lẫn
                bgColor = '#eef9ee';
                borderColor = '#a5d6a7';
              } else {
                bgColor = '#fff';
              }
            }
          }

          return (
            <TouchableOpacity
              key={idx}
              activeOpacity={0.8}
              style={[
                styles.option,
                { backgroundColor: bgColor, borderColor: borderColor },
              ]}
              onPress={() => handleSelect(item.id, idx)}
            >
              <Text style={styles.optionText}>
                {String.fromCharCode(65 + idx)}. {opt}
              </Text>
            </TouchableOpacity>
          );
        })}

        {submitted && (
          <View style={styles.explanationBox}>
            <Text style={styles.explanation}>
              <Text style={{ fontWeight: 'bold' }}>Giải thích:</Text> {item.explanation}
            </Text>
          </View>
        )}

      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.timerBox}>
        <Text style={styles.timerText}>
          ⏱️ Thời gian còn lại: <Text style={{ fontWeight: 'bold' }}>{formatTime(timeLeft)}</Text>
        </Text>
      </View>

      <FlatList
        data={questions}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: scale(16) }}
      />

      {!submitted && (
        <TouchableOpacity style={styles.submitBtn} onPress={() => handleSubmit()}>
          <Text style={styles.submitText}><Ionicons name="document-text" size={22} color="#fff" /></Text>
        </TouchableOpacity>
      )}

      {submitted && (
        <TouchableOpacity style={[styles.submitBtn, { backgroundColor: '#888' }]} onPress={() => navigation.goBack()}>
          <Text style={styles.submitText}><Ionicons name="arrow-back" size={22} color="#fff" /></Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f6f4',
  },
  timerBox: {
    padding: scale(12),
    backgroundColor: '#fffde7',
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  timerText: {
    fontSize: moderateScale(16),
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: scale(12),
    padding: scale(16),
    marginBottom: verticalScale(20),
    elevation: 2,
  },
  question: {
    fontWeight: 'bold',
    fontSize: moderateScale(16),
    marginBottom: verticalScale(10),
    color: '#2e3d49',
  },
  option: {
    padding: scale(12),
    marginVertical: verticalScale(4),
    borderRadius: scale(8),
    borderWidth: 1,
  },
  optionText: {
    fontSize: moderateScale(15),
  },
  explanationBox: {
    marginTop: verticalScale(12),
    backgroundColor: '#f1f8e9',
    padding: scale(10),
    borderRadius: scale(8),
  },
  explanation: {
    fontStyle: 'italic',
    color: '#455a64',
  },
  submitBtn: {
    backgroundColor: '#2e7d32',
    padding: scale(16),
    alignItems: 'center',
    margin: scale(16),
    borderRadius: scale(10),
  },
  submitText: {
    color: 'white',
    fontSize: moderateScale(16),
    fontWeight: 'bold',
  },
});
