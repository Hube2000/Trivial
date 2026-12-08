import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  sleep,
} from "react-native";

  // fix the unknown characters 
  function decodeCharacters(text) {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

export default function QuestionComponent({ item }) {
  return (
    <View style={styles.questionBox}>
      <Text style={styles.question}>{decodeCharacters(item.question)}</Text>
      <Text style={styles.spec}>
        {decodeCharacters(item.type)} - {item.difficulty} - {decodeCharacters(item.category)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  questionBox: {},
  question: {
    fontWeight: "bold",
  },
  Spec: {
    fontSize: 16,
    color: "#666",
  },
});
