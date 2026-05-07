import { Stack } from "expo-router";

export default function ScreenLayout() {
  return (
  <Stack screenOptions={{headerShown: false}}>
  <Stack.Screen name="Dashboard" />
  <Stack.Screen name="Students" />
  <Stack.Screen name="Teachers" />
  <Stack.Screen name="CommingSoon" />
  </Stack>
  );
}
