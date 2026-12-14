import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import QuestionComponent from "../../Library/QuestionComponent";
import { decodeCharacters } from "../../Library/QuestionComponent";

//const
const API_AMOUNT_OF_QUESTION_IN_BDD =
  "https://opentdb.com/api_count_global.php";
const API = "https://opentdb.com/api.php?amount="; // need to add the number of question to fetch after the "="
//don't forget to add the &token=YOURTOKENHERE
const API_GET_SESSION_TOKEN =
  "https://opentdb.com/api_token.php?command=request";
const API_RESET_SESSION_TOKEN =
  "https://opentdb.com/api_token.php?command=reset&token="; // add the token after the "="

const API_GET_TYPES = "https://opentdb.com/api_category.php"; //get the list of categories
//main
export default function library() {
  const [likes, setLikes] = useState([]);
  async function aimer(id) {
    let nouveaux;
    if (likes.includes(id)) {
      nouveaux = likes.filter((l) => l !== id);
    } else {
      nouveaux = [...likes, id];
    }
    setLikes(nouveaux);
    AsyncStorage.setItem("likes", JSON.stringify(nouveaux));
  }
  async function chargerLikes() {
    const texte = await AsyncStorage.getItem("likes");

    if (texte !== null) {
      setLikes(JSON.parse(texte));
    }
  }
  //questions fetching and gestion
  const [session, SetSession] = useState(null);
  const [amountQuestionBDD, setAmountQuestionBDD] = useState(null);
  const [questions, setQuestions] = useState(null);
  const [ALLQuestions, setALLQuestions] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);

  //filter
  const [typeListe, setTypeListe] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [showCategory, setShowCategory] = useState(false);

  useEffect(() => {
    chargerLikes();
    LoadQuestions();
    GetTypeList(); //for the filter
  }, []);

  if (questions == null || session == null || amountQuestionBDD == null) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  // for the filter
  async function GetTypeList() {
    const typeListResponse = await fetch(API_GET_TYPES);
    const typeListData = await typeListResponse.json();
    const typeList = typeListData.trivia_categories.map((item) => item.name);
    setTypeListe(typeList);
  }

  async function LoadQuestions() {
    setLoadingMore(true);
    //get token
    const tokenResponse = await fetch(API_GET_SESSION_TOKEN);
    const tokenData = await tokenResponse.json();
    const token = tokenData.token;
    SetSession(token);

    //get amount of questions
    const amountResponse = await fetch(API_AMOUNT_OF_QUESTION_IN_BDD);
    const amountData = await amountResponse.json();
    const amount = amountData.overall.total_num_of_questions;
    setAmountQuestionBDD(amount);

    //1st getquestion
    const questionsResponse = await fetch(`${API}50&token=${token}`); //limit of 50 questions per request
    const questionsData = await questionsResponse.json();

    if (questionsData.response_code !== 0) {
      console.log("API ERROR :", questionsData.response_code); //error 5 = timeout, to many request
      setLoadingMore(false);
      return;
    }
    let allQuestions = questionsData.results;
    setQuestions(allQuestions);

    //limit of 50 questions per request
    console.log("end of the question fetching cycle ");
    console.log("Requested : 50");
    console.log("Received : ", questionsData.results.length);

    //save in useState
    if (ALLQuestions == null) {
      setALLQuestions(allQuestions);
    } else {
      setALLQuestions([...ALLQuestions, ...allQuestions]);
    }
    setLoadingMore(false);
  }

  //filter for the lib

  const visibleQuestions = ALLQuestions.filter((question) => {
    if (
      selectedCategory &&
      question.category === selectedCategory &&
      selectedDifficulty &&
      question.difficulty === selectedDifficulty
    ) {
      return true;
    }
    if (
      selectedCategory &&
      question.category === selectedCategory &&
      selectedDifficulty == null
    ) {
      return true;
    }
    if (
      selectedDifficulty &&
      question.difficulty === selectedDifficulty &&
      selectedCategory == null
    ) {
      return true;
    }
    return false;
  });

  //
  //MAIN PAGE
  //

  return (
    <ScrollView contentContainerStyle={styles.accueilContent}>
      {/* filtre difficulté */}
      <Text style={{ fontWeight: "bold", margin: 10 }}>Difficultés :</Text>
      <View style={styles.difficultyRow}>
        <ScrollView horizontal={true}>
          <Pressable
            key="easy"
            style={[
              styles.difficultyButton,
              selectedDifficulty === "easy" && styles.difficultyButtonActive,
            ]}
            onPress={() => {
              if (selectedDifficulty === "easy") {
                setSelectedDifficulty(null);
              } else setSelectedDifficulty("easy");
            }}
            title="easy"
          >
            <Text
              style={[
                styles.difficultyButtonText,
                selectedDifficulty === "easy" &&
                  styles.difficultyButtonTextActive,
              ]}
            >
              easy{" "}
            </Text>
          </Pressable>
          <Pressable
            key="medium"
            style={[
              styles.difficultyButton,
              selectedDifficulty === "medium" && styles.difficultyButtonActive,
            ]}
            onPress={() => {
              if (selectedDifficulty === "medium") {
                setSelectedDifficulty(null);
              } else setSelectedDifficulty("medium");
            }}
            title="medium"
          >
            <Text
              style={[
                styles.difficultyButtonText,
                selectedDifficulty === "medium" &&
                  styles.difficultyButtonTextActive,
              ]}
            >
              medium{" "}
            </Text>
          </Pressable>
          <Pressable
            key="hard"
            onPress={() => {
              if (selectedDifficulty === "hard") {
                setSelectedDifficulty(null);
              } else setSelectedDifficulty("hard");
            }}
            style={[
              styles.difficultyButton,
              selectedDifficulty === "hard" && styles.difficultyButtonActive,
            ]}
          >
            <Text
              style={[
                styles.difficultyButtonText,
                selectedDifficulty === "hard" &&
                  styles.difficultyButtonTextActive,
              ]}
            >
              {" "}
              hard{" "}
            </Text>
          </Pressable>
        </ScrollView>
      </View>
      {/* dépliants par catégorie */}
      {typeListe.map((category) => {
        const categoryQuestions = ALLQuestions.filter(
          (question) =>
            question.category === category &&
            (!selectedDifficulty || question.difficulty === selectedDifficulty),
        );

        const isExpanded = selectedCategory === category;

        return (
          <View key={category}>
            <Pressable onPress={() => aimer(category)}>
              <Text>{likes.includes(category) ? "★" : "☆"}</Text>
            </Pressable>
            <Pressable
              style={styles.categoryHeader}
              onPress={() => setSelectedCategory(isExpanded ? null : category)}
            >
              <Text style={styles.categoryTitle}>
                {isExpanded ? "▼" : "▶"} {category} ({categoryQuestions.length})
              </Text>
            </Pressable>

            {isExpanded && categoryQuestions.length === 0 && (
              <Text style={styles.empty}>
                Aucune question chargée pour cette catégorie : Chargez plus de
                questions
              </Text>
            )}

            {isExpanded &&
              categoryQuestions.map((item, index) => (
                <View key={`${category}-${index}`} style={styles.question}>
                  <Pressable
                  onPress={() => router.push({
                    pathname: "/questionLibrary/[question]",
                    params: {
                      question: item.question,
                      type: item.type,
                      difficulty: item.difficulty,
                      category: item.category,
                      correctAnswer: item.correct_answer,
                      incorrectAnswers: item.incorrect_answers
                    },
                  })}
                  accessibilityRole="button"
                  accessibilityLabel={`Ouvrir la fiche détail de la question : ${decodeCharacters(item.question)}`}>
                  <QuestionComponent item={item} />
                  </Pressable>
                </View>
              ))}
          </View>
        );
      })}

      {/* remplace le onEndReached de la FlatList */}
      <Pressable
        style={styles.loadMore}
        onPress={() => LoadQuestions()}
        disabled={loadingMore}
      >
        {loadingMore ? (
          <ActivityIndicator />
        ) : (
          <Text>Charger plus de questions ({ALLQuestions.length})</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  accueilContent: {
    padding: 12,
    alignItems: "stretch",
  },
  difficultyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  difficultyButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderRadius: 16,
    marginHorizontal: 6,
    justifyContent: "space-around",
  },
  difficultyButtonText: {
    color: "black",
  },
  difficultyButtonActive: {
    backgroundColor: "#a34c8c",
  },
  difficultyButtonTextActive: {
    color: "white",
  },
  categoryHeader: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderRadius: 18,
    backgroundColor: "pink",
  },
  categoryTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  question: {
    marginHorizontal: 8,
    marginBottom: 8,
    padding: 12,
    backgroundColor: "#f6f7f8",
    borderRadius: 8,
    borderWidth: 0.5,
    borderLeftWidth: 3,
    borderLeftColor: "#a34c8c",
  },
  empty: {
    textAlign: "center",
    marginBottom: 8,
  },
  loadMore: {
    alignItems: "center",
    paddingVertical: 12,
    marginTop: 4,
    borderWidth: 1,
    borderRadius: 20,
  },
});
