import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// fix the unknown characters
function decodeCharacters(text) {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

async function SaveCurentScore(score) {
  await AsyncStorage.setItem("currentScore", score.toString());
}

export default function TriviaQuestionComponent({ item, score, onScoreChange }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [bestScore, setBestScore] = useState(0);

  async function fetchBestScore() {
    const bestScore = await AsyncStorage.getItem("bestScore");
    setSelectedAnswer(null);
    if (bestScore === null || bestScore <= 0) {
      await AsyncStorage.setItem("bestScore", "0");
      setBestScore(0);
    } else {
      await AsyncStorage.setItem("bestScore", bestScore.toString());
      setBestScore(parseInt(bestScore));
    }
  }

  useEffect(() => {
    fetchBestScore().catch((error) => {
      console.error("Impossible de charger le score", error);
    });
    setSelectedAnswer(null);
  }, [item]);

  const answers = [
    ...(item.incorrect_answers || []),
    item.correct_answer,
  ].filter(Boolean);

  answers.sort(() => Math.random() - 0.5); // Mélange les réponses pour éviter que la bonne réponse soit toujours à la même position

  const actualiseScore = async (choice) => {
    if (choice === item.correct_answer) {
      const newScore = score + 1;
      SaveCurentScore(newScore);
      onScoreChange(newScore);
      if (newScore > bestScore) {
        setBestScore(newScore);
        await AsyncStorage.setItem("bestScore", newScore.toString());
      }
    }
  };

  return (
    <View>
      <Text style={styles.question}>{decodeCharacters(item.question)}</Text>
      <Text style={{ color: "grey" }}>Score : {score}</Text>
      <View style={{ gap: 8 }}>
        {answers.map((answer, index) => (
          <Pressable
            key={`${answer}-${index}`}
            disabled={selectedAnswer !== null} //empêche la selection après avoir choisi une réponse
            onPress={() => {
              (setSelectedAnswer(answer), actualiseScore(answer));
            }}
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
