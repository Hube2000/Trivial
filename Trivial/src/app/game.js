import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Text, View, StyleSheet, Pressable } from "react-native";

// Les URLs des API
const API = "https://opentdb.com/api.php?"; // Le lien API ne marche pas sans la précision du nombre de question (amount=x)
const API_CATEGORY = "https://opentdb.com/api_category.php";
export default function game() {
  const router = useRouter();
  const [param, setParam] = useState(null);

  return (
     <View style={styles.card}>
      <View style={styles.shadow} />
      <View style={styles.accueil}>
        <Text style={styles.textTitre}>Options</Text>
        <Text style={styles.textParam}>Nombre de questions</Text>
        <Pressable
          style={styles.buttonAccueil}
          onPress={() => router.push(`/game`)}
          accessibilityRole="button"
          accessibilityLabel={`Lancer une partie`}
        >
          <Text style={styles.buttonAccueilText}>+1</Text>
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

