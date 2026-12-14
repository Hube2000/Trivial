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
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Trivia() {
  const [currentScore, setCurrentScore] = useState(0);
  async function LoadCurentScore() {
    setCurrentScore(await AsyncStorage.getItem("currentScore"));
  }

  const params = useLocalSearchParams();
  const api = Array.isArray(params.api) ? params.api[0] : params.api;
  const [questions, setQuestions] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0); // index de la page
  const currentQuestion = questions ? questions[questionIndex] : null; // le ? c'est pour éviter une erreur avant le chargement
  useEffect(() => {
    LoadCurentScore().catch((error) => {
      console.error("Impossible de charger le score", error);
    });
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
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.containerBis}>
        {currentQuestion ? (
          <>
            <View style={styles.question}>
              <TriviaQuestionComponent
                style={styles.propalQuestion}
                item={currentQuestion}
              />
            </View>
            <View>
              <Pressable
                style={styles.suivant}
                onPress={() => {
                  setQuestionIndex(questionIndex + 1);
                }}
              >
                <Text style={styles.suivantText}>Question suivante</Text>
              </Pressable>
            </View>
          </>
        ) : (
          <Text style={styles.finQuizz}>
            Fin du quizz, ton score : {currentScore}
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    marginHorizontal: "12%",
    marginVertical: "20%",
    boxShadow: "8px 8px 0px 0px rgba(0, 0, 0, 0.25)",
    borderRadius: 20,
  },
  containerBis: {
    flex: 1,
    borderRadius: 20,
    padding: "1%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "pink",
  },
  question: {
    marginBottom: 8,
    padding: 12,
  },
  propalQuestion: {
    marginBottom: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 8,
  },
  suivant: {
    backgroundColor: "black",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  suivantText: {
    color: "white",
  },
  finQuizz: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
