import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import TriviaQuestionComponent from "../../Library/TriviaQuestionComponent";

export default function Trivia() {
  const params = useLocalSearchParams();
  const api = Array.isArray(params.api) ? params.api[0] : params.api;
  const [questions, setQuestions] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0); // index de la page
  const currentQuestion = questions ? questions[questionIndex] : null; // le ? c'est pour éviter une erreur avant le chargement
  useEffect(() => {
    if (api) {
      setQuestionIndex(0);
      setQuestions(null);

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
      {currentQuestion ? (
        <>
          <View style={styles.question}>
            <TriviaQuestionComponent item={currentQuestion} />
          </View>
          <View>
            <Pressable
              onPress={() => {
                setQuestionIndex(questionIndex + 1);
              }}
            >
              <Text>Question suivante</Text>
            </Pressable>
          </View>
        </>
      ) : (
        <Text>Aucune question trouvée</Text>
      )}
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
