import CrewProvider from "@/context/CrewContext";
import { Stack } from "expo-router";

const RootLayout = () => {
  return (
    <CrewProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Start" }} />
        <Stack.Screen name="scan" options={{ title: "Scanner" }} />
        <Stack.Screen name="crew/index" options={{ title: "Crew" }} />
        <Stack.Screen name="crew/[id]" options={{ title: "Kompas" }} />
      </Stack>
    </CrewProvider>
  );
};

export default RootLayout;
