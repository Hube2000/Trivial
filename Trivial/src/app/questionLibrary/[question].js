import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { decodeCharacters } from "../../Library/QuestionComponent";

function firstParam(value) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function listParam(value) {
  if (Array.isArray(value)) {
    return value;
  }
  return value ? [value] : [];
}

export default function QuestionDetail() {
  const {
    question: questionParam,
    type: typeParam,
    difficulty: difficultyParam,
    category: categoryParam,
    correctAnswer: correctAnswerParam,
    incorrectAnswers: incorrectAnswersParam,
  } = useLocalSearchParams();
  const question = firstParam(questionParam);
  const correctAnswer = firstParam(correctAnswerParam);
  const answers = [
    ...listParam(incorrectAnswersParam).map((answer) => ({
      answer,
      isCorrect: false,
    })),
    ...(correctAnswer ? [{ answer: correctAnswer, isCorrect: true }] : []),
  ];

  for (let i = answers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [answers[i], answers[j]] = [answers[j], answers[i]];
  }

  if (!question) {
    return (
      <View style={styles.empty}>
        <Text>Fiche question indisponible.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.metadata}>
        {decodeCharacters(firstParam(categoryParam))} · {}
        {firstParam(difficultyParam)} ·{" "}
        {decodeCharacters(firstParam(typeParam))}
      </Text>
      <Text style={styles.question}>{decodeCharacters(question)}</Text>
      <Text style={styles.sectionTitle}>Réponses :</Text>
      {answers.map(({ answer, isCorrect }, index) => (
        <View
          key={`${index}-${answer}`}
          style={[styles.answer, isCorrect && styles.correctAnswer]}
        >
          <Text>{decodeCharacters(answer).replace(/,(?!\s)/g, ", ")}</Text>
          {isCorrect && <Text style={styles.correctLabel}>Bonne réponse</Text>}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    gap: 12,
  },
  metadata: {
    color: "#666",
    textTransform: "capitalize",
  },
  question: {
    fontSize: 20,
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 12,
  },
  answer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    gap: 6,
  },
  correctAnswer: {
    borderColor: "#2e7d32",
    backgroundColor: "#e8f5e9",
  },
  correctLabel: {
    color: "#2e7d32",
    fontWeight: "600",
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
});
