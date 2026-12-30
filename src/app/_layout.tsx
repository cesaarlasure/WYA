import CrewProvider, { CrewContext } from "@/context/CrewContext";
import { Stack } from "expo-router";
import { useContext } from "react";
import { ActivityIndicator, View } from "react-native";

const RootNavigator = () => {
  const { loading, crew } = useContext(CrewContext);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return (
    <Stack>
      <Stack.Protected guard={crew === null}>
        <Stack.Screen name="index" options={{ title: "Start" }} />
        <Stack.Screen name="scan" options={{ title: "Scanner" }} />
      </Stack.Protected>
      <Stack.Protected guard={crew !== null}>
        <Stack.Screen name="crew/index" options={{ title: "Crew" }} />
        <Stack.Screen name="crew/[id]" options={{ title: "Kompas" }} />
      </Stack.Protected>
    </Stack>
  );
};
const RootLayout = () => {
  return (
    <CrewProvider>
      <RootNavigator />
    </CrewProvider>
  );
};

export default RootLayout;
