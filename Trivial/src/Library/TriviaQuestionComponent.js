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

  answers.sort(() => Math.random() - 0.5); // Mélange les réponses pour éviter que la bonne réponse soit toujours à la même position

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
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
  },
  correctAnswer: {
    borderWidth: 1,
    borderColor: "green",
  },
  incorrectAnswer: {
    borderWidth: 1,
    borderColor: "red",
  },
});
