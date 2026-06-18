import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index"            options={{ headerShown: false }} />
      <Stack.Screen name="register"         options={{ headerShown: false }} />
      <Stack.Screen name="login"            options={{ headerShown: false }} />
      <Stack.Screen name="journey-planner"  options={{ headerShown: false }} />
      <Stack.Screen name="bus-results"      options={{ headerShown: false }} />
      <Stack.Screen name="seat-selection"   options={{ headerShown: false }} />
      <Stack.Screen name="payment"          options={{ headerShown: false }} />
      <Stack.Screen name="payment-success"  options={{ headerShown: false }} />
      <Stack.Screen name="live-tracking"    options={{ headerShown: false }} />
    </Stack>
  );
}