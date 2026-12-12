import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import QuestionComponent from "../../Library/QuestionComponent";

export default function Trivia() {
  const params = useLocalSearchParams();
  const api = Array.isArray(params.api) ? params.api[0] : params.api;
  const [questions, setQuestions] = useState(null);

  useEffect(() => {
    if (api) {
      async function loadQuestions() {
        const response = await fetch(api);
        const data = await response.json();
        setQuestions(data.results);
      }

      loadQuestions();
    }
  }, [api]);

  if (questions == null) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {questions.map((item, index) => (
        <View key={index} style={styles.question}>
          <QuestionComponent item={item} />
        </View>
      ))}
      {questions.length === 0 && <Text>Aucune question trouvée</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },
  question: {
    marginBottom: 8,
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
  },
});
