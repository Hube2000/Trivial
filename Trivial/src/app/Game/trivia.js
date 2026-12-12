import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

function decodeCharacters(text) {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}
//(nbQuestion, category, difficulty, type);
export default function QuestionComponent() {
  const link = useGlobalSearchParams();
  return (
    <View>
      <Text>LE TRIVIA C ICI</Text>
      <Text>{link.api}</Text>
    </View>
  );
}
