import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  sleep,
} from "react-native";

function decodeCharacters(text) {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}
//(nbQuestion, category, difficulty, type);
const QuestionComponent = ({ nbQuestion, difficulty, category, type }) => {
  return (
    <View>
      <Text>LE TRIVA C ICI</Text>
      <Text>
        {nbQuestion} - {difficulty} - {category} - {type}
      </Text>
    </View>
  );
};
