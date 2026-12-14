import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as Device from "expo-device";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
const deviceName = Device.deviceName;

// il faut rajouter expo-devicepr le profile

export default function profil() {
  const [likes, setLikes] = useState([]);
  function afficherIndisponible() {
    Alert.alert("Cette fonctionnalité n'est pas encore disponible.");
  }

  async function chargerLikes() {
    const texte = await AsyncStorage.getItem("likes");
    const bestScore = await AsyncStorage.getItem("bestScore");

    if (texte !== null) {
      setLikes(JSON.parse(texte));
    } else {
      setLikes([]);
    }
  }

  const [bestScore, setBestScore] = useState(0);
  async function chargerBestScore() {
    const bestScore = await AsyncStorage.getItem("bestScore");
    if (bestScore === null || bestScore <= 0) {
      await AsyncStorage.setItem("bestScore", "0");
      setBestScore(0);
    } else {
      setBestScore(await AsyncStorage.getItem("bestScore"));
    }
  }

  useEffect(() => {
    chargerBestScore(); //for the best score
    chargerLikes(); //for the filter
  }, []);
  return (
    <View style={styles.card}>
      <Pressable
        style={styles.reloadButton}
        onPress={() => {
          chargerLikes();
          chargerBestScore();
        }}
      >
        <Text style={styles.reloadButtonText}>↻</Text>
      </Pressable>
      <View style={styles.shadow} />
      <View style={styles.profil}>
        <Text style={styles.textConnexion}>Bienvenue</Text>
        <Text style={styles.profilText}>{deviceName}</Text>
        <Text style={styles.profilText}>Meilleur score : {bestScore}</Text>
        <ScrollView style={styles.likesScroll}>
          <Text style={styles.profilText}>
            Cathegory prefere : {"\n"}
            {likes.join("\n")}
          </Text>
        </ScrollView>
        <View style={styles.connexion}>
          <Pressable
            style={styles.buttonConnexion}
            onPress={afficherIndisponible}
            accessibilityRole="button"
            accessibilityLabel={`Connexion par Google`}
          >
            <Text style={styles.buttonConnexionText}>G</Text>
          </Pressable>
          <Pressable
            style={styles.buttonConnexion}
            onPress={afficherIndisponible}
            accessibilityRole="button"
            accessibilityLabel={`Connexion par Je sais plus ce que c'est M`}
          >
            <Text style={styles.buttonConnexionText}>M</Text>
          </Pressable>
          <Pressable
            style={styles.buttonConnexion}
            onPress={afficherIndisponible}
            accessibilityRole="button"
            accessibilityLabel={`Connexion par Facebook`}
          >
            <Text style={styles.buttonConnexionText}>F</Text>
          </Pressable>
        </View>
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
  profil: {
    flex: 1,
    position: "relative",
    borderRadius: 20,
    padding: "1%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "pink",
  },
  textConnexion: {
    fontSize: 24,
    fontWeight: "bold",
    margin: "2%",
  },
  reloadButton: {
    position: "absolute",
    top: 30,
    right: 15,
    zIndex: 1,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "grey",
  },
  reloadButtonText: {
    fontSize: 24,
  },
  profilText: {
    fontSize: 15,
    paddingHorizontal: "12%",
    paddingVertical: "3%",
    margin: "3%",
    borderWidth: 1,
    borderRadius: 20,
  },
  likesScroll: {
    maxHeight: 250, //ne pas toucher je sais pas pk mais ca fix les visuels de le mettre ultra haut
  },
  connexion: {
    position: "absolute",
    bottom: 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonConnexion: {
    borderRadius: 40,
    borderWidth: 1,
    borderColor: "grey",
    paddingHorizontal: 20,
    paddingVertical: 15,
    margin: "2%",
  },
  buttonConnexionText: {
    color: "grey",
  },
});
