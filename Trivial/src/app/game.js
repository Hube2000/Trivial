import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

// Les URLs des API
const API = "https://opentdb.com/api.php";
const API_CATEGORY = "https://opentdb.com/api_category.php";
export default function game() {
  const router = useRouter();
  const [param, setParam] = useState(null);
  const [nbQuestion, setNbQuestion] = useState(5);
  if (nbQuestion < 1) {
    setNbQuestion(1);
  }
  if (nbQuestion > 50) {
    setNbQuestion(50);
  }
  const [category, setCategory] = useState([]);
  const [selectedCategory, setselectedCategory] = useState(null);
  const API = "https://opentdb.com/api.php?amount=";

  async function GetCategory() {
    const categoryListResponse = await fetch(API_CATEGORY);
    const categoryListData = await categoryListResponse.json();
    const categoryList = categoryListData.trivia_categories.map(
      (item) => item.name,
    );
    setCategory(categoryList);
  }
  const [difficulty, setDifficulty] = useState([]);
  const [selectedDifficulty, setselectedDifficulty] = useState(null);
  const [type, setType] = useState([]);
  const [selectedType, setselectedType] = useState(null);

  useEffect(() => {
    GetCategory();
  }, []);

  async function startGame() {
    // const API_CATEGORY = "https://opentdb.com/api_category.php";
    // on start game build API link
    //ex:https://opentdb.com/api.php?amount=10&category=21&type=multiple
    // add the amount of question
    let BuildAPI = API + nbQuestion;
    // add the category if selected
    if (selectedCategory != null) {
      //fetch
      const api_category_json = await fetch(API_CATEGORY);
      const api_category_json_reponse = await api_category_json.json();
      //find the id for the category selected
      const category = api_category_json_reponse.trivia_categories.find(
        (item) => item.name === selectedCategory,
      );
      //build the link
      if (category) {
        BuildAPI = BuildAPI + "&category=" + category.id;
      }
    }
    // add the difficulty if selected
    if (selectedDifficulty != null) {
      BuildAPI = BuildAPI + "&difficulty=" + selectedDifficulty;
    }
    //add the type if selected
    if (selectedType != null) {
      BuildAPI = BuildAPI + "&type=" + selectedType;
    }

    //push the link to trivia page with param
    router.push({
      pathname: "/Game/trivia",
      params: {
        api: BuildAPI,
      },
    });
  }
  return (
    // a faire: on passe a trivia l'api deja complete( passer par une fonction pr build est push avec router les param et changes la page)
    //router.push({ pathname: '/account/settings', params: { user: 'jane' } });

    <View style={styles.card}>
      <View style={styles.accueil}>
        <Text style={styles.textTitre}>Options</Text>
        <Text style={styles.textParam}>Nombre de questions : {nbQuestion}</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Pressable
            style={styles.buttonAccueil}
            onPress={() => setNbQuestion(nbQuestion - 1)}
          >
            <Text style={styles.buttonAccueilText}>-1</Text>
          </Pressable>
          <Pressable
            style={styles.buttonAccueil}
            onPress={() => setNbQuestion(nbQuestion + 1)}
          >
            <Text style={styles.buttonAccueilText}>+1</Text>
          </Pressable>
        </View>
        <Text style={styles.textParam}>Catégories</Text>
        <View style={styles.categoryList}>
          <ScrollView horizontal>
            {category.map((categoryItem) => (
              <Pressable
                key={categoryItem}
                style={[
                  styles.categoryButton,
                  selectedCategory === categoryItem &&
                    styles.categoryButtonSelected,
                ]}
                onPress={() => {
                  if (selectedCategory === categoryItem) {
                    setselectedCategory(null);
                  } else setselectedCategory(categoryItem);
                }}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedCategory === categoryItem &&
                      styles.categoryButtonTextSelected,
                  ]}
                >
                  {categoryItem}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
 
        <Text style={styles.textParam}>Difficultés</Text>
        <View style={styles.categoryList}>
            {["easy", "medium", "hard"].map((difficultyItem) => (
              <Pressable
                key={difficultyItem}
                style={[
                  styles.categoryButton,
                  selectedDifficulty === difficultyItem &&
                    styles.categoryButtonSelected,
                ]}
                onPress={() => {
                  if (selectedDifficulty === difficultyItem) {
                    setselectedDifficulty(null);
                  } else setselectedDifficulty(difficultyItem);
                }}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedDifficulty === difficultyItem &&
                      styles.categoryButtonTextSelected,
                  ]}
                >
                  {difficultyItem}
                </Text>
              </Pressable>
            ))}
        </View>

        <Text style={styles.textParam}>Type</Text>
        <View style={styles.categoryList}>
            {["multiple", "boolean"].map((typeItem) => (
              <Pressable
                key={typeItem}
                style={[
                  styles.categoryButton,
                  selectedType === typeItem && styles.categoryButtonSelected,
                ]}
                onPress={() => {
                  if (selectedType === typeItem) {
                    setselectedType(null);
                  } else setselectedType(typeItem);
                }}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedType === typeItem &&
                      styles.categoryButtonTextSelected,
                  ]}
                >
                  {typeItem}
                </Text>
              </Pressable>
            ))}
        </View>

        <Pressable style={styles.buttonStart} onPress={startGame}>
          <Text style={styles.buttonStartText}>Start Game</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    position: "relative",
    marginHorizontal: "12%",
    marginVertical: "20%",
    boxShadow: "8px 8px 0px 0px rgba(0, 0, 0, 0.25)",
    borderRadius: 20,
  },

  accueil: {
    flex: 1,
    borderRadius: 20,
    padding: "1%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "pink",
  },
  textTitre: {
    fontSize: 24,
    fontWeight: "bold",
    margin: "1%",
  },
  buttonAccueil: {
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    margin: 20,
  },
  categoryList: {
    flexDirection: "row",
    marginVertical: 10,
  },
  categoryButton: {
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 5,
  },
  categoryButtonSelected: {
    backgroundColor: "#CB7087",
  },
  buttonStart: {
    backgroundColor: "black",
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    margin: 20,
  },
  buttonStartText:{
    color: "white",
    fontWeight: "bold"
  },
});
