import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style = {styles.card}>  
    <View style = {styles.shadow}/>
      <View style={styles.profil}>
        <Text style={styles.textConnexion}>Connexion</Text>
        <Text style={styles.profilText}>{/*profil.n*/} P'tit - {/*profil.pn*/} Mouton</Text> {/*pour futurement le blaze */}
        <Text style={styles.profilText}>{/*bestScore.n*/} 9999</Text> {/*pour futurement le meilleur score */}
        <Text style={styles.profilText}>{/*profil.n*/} Acteur Porno</Text> {/*pour futurement la catégorie pref */}
        <View style = {styles.connexion}>
        <Pressable style={styles.buttonConnexion}
            onPress={() => router.push(``)}
            accessibilityRole="button"
            accessibilityLabel={`Connexion par Google`}>
        <Text style={styles.buttonConnexionText}>G</Text>
        </Pressable>
        <Pressable style={styles.buttonConnexion}
                onPress={() => router.push(``)}
                accessibilityRole="button"
                accessibilityLabel={`Connexion par Je sais plus ce que c'est M`}>
        <Text style={styles.buttonConnexionText}>M</Text>
        </Pressable>
        <Pressable style={styles.buttonConnexion}
                onPress={() => router.push(``)}
                accessibilityRole="button"
                accessibilityLabel={`Connexion par Facebook`}>
        <Text style={styles.buttonConnexionText}>F</Text>
      </Pressable>
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card:{
    flex: 1,
    position: "relative",
    marginHorizontal: "12%",
    marginVertical: "20%",
  },
  shadow:{
      position: "absolute",
      top: 8,
      left: 8,
      right: -10,
      bottom: -10,
      borderRadius: 20,
      backgroundColor: "#bfc4c8",
  },
  profil: {
    flex: 1,
    position: "relative",
    borderRadius: 20,
    padding : "1%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "pink",
  },
  textConnexion: {
    fontSize: 24,
    fontWeight: "bold",
    margin : "2%",
  },
  profilText: {
    fontSize: 15,
    paddingHorizontal : "12%",
    paddingVertical: "3%",
    margin: "3%",
    borderWidth: 1,
    borderRadius: 20,
  },
  connexion:{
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
    margin:"2%",
  },
  buttonConnexionText: {
    color: "grey",
  },
});
