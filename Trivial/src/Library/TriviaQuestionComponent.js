import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// fix the unknown characters
function decodeCharacters(text) {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

export default function TriviaQuestionComponent({ item }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  useEffect(() => {
    setSelectedAnswer(null);
  }, [item]);

  const answers = [
    ...(item.incorrect_answers || []),
    item.correct_answer,
  ].filter(Boolean);

  return (
    <View>
      <Text style={styles.question}>{decodeCharacters(item.question)}</Text>
      <View style={{ gap: 8 }}>
        {answers.map((answer, index) => (
          <Pressable
            key={`${answer}-${index}`}
            disabled={selectedAnswer !== null} //empêche la selection après avoir choisi une réponse
            onPress={() => setSelectedAnswer(answer)}
            style={[
              styles.answer,
              selectedAnswer !== null &&
                answer === item.correct_answer &&
                styles.correctAnswer,
              selectedAnswer === answer &&
                answer !== item.correct_answer &&
                styles.incorrectAnswer,
            ]}
          >
            <Text>{decodeCharacters(answer)}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  question: {
    fontWeight: "bold",
    marginBottom: 12,
  },
  answer: {
    marginBottom: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 8, 
  },
  correctAnswer: {
    borderWidth: 2,
    borderColor: "green",
  },
  incorrectAnswer: {
    borderWidth: 2,
    borderColor: "red",
  },
});
