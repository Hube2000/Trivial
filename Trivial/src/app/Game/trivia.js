import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  sleep,
} from "react-native";
import { useEffect, useState } from "react";
import { serchParams } from "expo-router";
import { useRouter, router, getParam } from "expo-router";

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
  API = router.background.getParam("api");
  return (
    <View>
      <Text>LE TRIVA C ICI</Text>
      <Text>{API}</Text>
    </View>
  );
}
