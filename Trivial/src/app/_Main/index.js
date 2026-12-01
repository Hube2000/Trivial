import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.card}>
      <View style={styles.shadow} />
      <View style={styles.accueil}>
        <Text style={styles.textAccueil}>Salut</Text>
        {/*pour futurement le pseudo */}
        <Text style={styles.textAccueil}>On se fait une partie ?</Text>
        <Pressable
          style={styles.buttonAccueil}
          onPress={() => router.push(`_Main/game`)}
          accessibilityRole="button"
          accessibilityLabel={`Lancer une partie`}
        >
          <Text style={styles.buttonAccueilText}>Commencer</Text>
        </Pressable>
        <Pressable
          style={styles.buttonQuestion}
          onPress={() => router.push(`../library`)}
          accessibilityRole="button"
          accessibilityLabel={`Ouvrir la librairie des questions`}
        >
          <Text>Voir les questions</Text>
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
  textAccueil: {
    fontSize: 24,
    fontWeight: "bold",
    margin: "1%",
  },
  buttonAccueil: {
    backgroundColor: "black",
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    margin: 20,
  },
  buttonAccueilText: {
    color: "white",
  },
  buttonQuestion: {
    position: "absolute",
    bottom: 30,
  },
});
