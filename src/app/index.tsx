import CompassDial from "@/components/CompassDial";
import Logo from "@/components/Logo";
import { CrewContext } from "@/context/CrewContext";
import { colors, fonts, sharedStyles } from "@/theme";
import { router } from "expo-router";
import { useContext, useState } from "react";
import {
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const Index = () => {
  const { nickname, setNickname, createCrew } = useContext(CrewContext);
  const [error, setError] = useState<string>("");

  const handleCreate = async () => {
    if (nickname.trim().length < 2) {
      setError("Choose a nickname of at least 2 characters");
      return;
    }

    setError("");

    try {
      await createCrew();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleJoin = () => {
    if (nickname.trim().length < 2) {
      setError("Choose a nickname of at least 2 characters");
      return;
    }
    setError("");
    router.push("/scan");
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <View style={styles.hero}>
        <View style={styles.dial}>
          <CompassDial size={540} rotation={-20} showLetters={false} />
        </View>
        <Logo width={200} />
        <Text style={styles.slogan}>
          Ever lost your friends at a party? Not anymore.
        </Text>
      </View>
      <View style={styles.form}>
        <Text style={sharedStyles.label}>Your nickname</Text>
        <TextInput
          style={[sharedStyles.input, styles.input]}
          onChangeText={(nickname) => setNickname(nickname)}
          value={nickname}
          placeholder="Your nickname"
          placeholderTextColor={colors.muted}
        />
        {error !== "" && <Text style={sharedStyles.error}>{error}</Text>}
        <Pressable style={sharedStyles.button} onPress={handleCreate}>
          <Text style={sharedStyles.buttonText}>New crew</Text>
        </Pressable>
        <Pressable
          style={[sharedStyles.button, sharedStyles.secondaryButton]}
          onPress={handleJoin}
        >
          <Text
            style={[sharedStyles.buttonText, sharedStyles.secondaryButtonText]}
          >
            Join crew
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 22,
    overflow: "hidden",
  },
  dial: {
    position: "absolute",
    opacity: 0.6,
  },
  slogan: {
    maxWidth: 270,
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 17,
    lineHeight: 25,
    textAlign: "center",
  },
  form: {
    gap: 12,
    paddingTop: 28,
    paddingHorizontal: 24,
    paddingBottom: 64,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.surface,
  },
  input: {
    marginBottom: 8,
  },
});

export default Index;
