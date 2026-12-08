import { Pressable, StyleSheet, Text, View } from "react-native";

export default function chargement() {
  return (
    <View style={styles.card}>
      <View style={styles.shadow} />
      <View style={styles.accueil}>
        <Text style={styles.textAccueil}>ET ZEEEEEE PARTIIIIIIIIIIII</Text>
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
});

