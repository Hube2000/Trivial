import { StyleSheet, Text, View } from "react-native";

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
  const answers = [
    ...(item.incorrect_answers || []),
    item.correct_answer,
  ].filter(Boolean);

  return (
    <View style={styles.questionBox}>
      <Text style={styles.question}>{decodeCharacters(item.question)}</Text>
      <View style={{ gap: 8 }}>
        {answers.map((answer, index) => (
          <View key={`${answer}-${index}`} style={styles.answer}>
            <Text>{decodeCharacters(answer)}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  questionBox: {},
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
});
