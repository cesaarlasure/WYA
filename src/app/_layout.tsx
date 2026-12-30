import CrewProvider, { CrewContext } from "@/context/CrewContext";
import { colors, fonts } from "@/theme";
import { Figtree_400Regular } from "@expo-google-fonts/figtree/400Regular";
import { Figtree_500Medium } from "@expo-google-fonts/figtree/500Medium";
import { Figtree_600SemiBold } from "@expo-google-fonts/figtree/600SemiBold";
import { Figtree_700Bold } from "@expo-google-fonts/figtree/700Bold";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useContext } from "react";
import { ActivityIndicator, View } from "react-native";

const RootNavigator = () => {
  const { loading, crew } = useContext(CrewContext);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.accent,
        headerTitleStyle: { color: colors.text, fontFamily: fonts.semiBold },
        headerTitleAlign: "center",
        headerShadowVisible: false,
        headerBackButtonDisplayMode: "minimal",
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Protected guard={crew === null}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="scan" options={{ title: "Join a crew" }} />
      </Stack.Protected>
      <Stack.Protected guard={crew !== null}>
        <Stack.Screen name="crew/index" options={{ headerShown: false }} />
        <Stack.Screen name="crew/[id]" options={{ title: "Compass" }} />
      </Stack.Protected>
    </Stack>
  );
};
const RootLayout = () => {
  const [fontsLoaded, fontError] = useFonts({
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <CrewProvider>
      <StatusBar style="light" />
      <RootNavigator />
    </CrewProvider>
  );
};

export default RootLayout;
