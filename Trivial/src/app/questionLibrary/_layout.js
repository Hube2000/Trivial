import { Stack } from "expo-router";

export default function questionLibraryLayout() {
  return (
    <Stack>
      <Stack.Screen name="library" options={{ title: "Library" }} />
      <Stack.Screen name="[question]" options={{ title: "Détail" }} />
    </Stack>
  );
}