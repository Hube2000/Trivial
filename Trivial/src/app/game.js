import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

// Les URLs des API
const API = "https://opentdb.com/api.php?"; // Le lien API ne marche pas sans la précision du nombre de question (amount=x)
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

  async function GetCategory() {
    const categoryListResponse = await fetch(API_CATEGORY);
    const categoryListData = await categoryListResponse.json();
    const categoryList = categoryListData.trivia_categories.map(
      (item) => item.name,
    );
    setCategory(categoryList);
  }
  const [difficulty, setDifficulty] = useState(null);
  const [type, setType] = useState(null);

  useEffect(() => {
    GetCategory();
  }, []);

  return (
    <View style={styles.card}>
      <View style={styles.shadow} />
      <View style={styles.accueil}>
        <Text style={styles.textTitre}>Options</Text>
        <Text style={styles.textParam}>Nombre de questions</Text>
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
        <Text style={styles.textParam}>Nombre de question: {nbQuestion}</Text>
        <Text style={styles.textParam}>Catégorie: {category}</Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <ScrollView horizontal={true}>
            {category.map((categoryItem) => (
              <Pressable
                key={categoryItem}
                onPress={() => {
                  if (selectedCategory === categoryItem) {
                    setselectedCategory(null);
                  } else setselectedCategory(categoryItem);
                }}
              >
                <Text>| {categoryItem} |</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
        <Text style={styles.textParam}>Catégorie: {selectedCategory}</Text>
        <Text style={styles.textParam}>Difficulté: {difficulty}</Text>
        <Text style={styles.textParam}>Type: {type}</Text>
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
  },
  shadow: {
    position: "absolute",
    top: 8,
    left: 8,
    right: -10,
    bottom: -10,
    borderRadius: 20,
    backgroundColor: "#bfc4c8",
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
});
