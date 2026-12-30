import { CrewContext } from "@/context/CrewContext";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const Index = () => {
  const { userId, nickname, setNickname, crew, createCrew } =
    useContext(CrewContext);
  const [error, setError] = useState<string>("");

  const handleCreate = async () => {
    if (nickname.trim().length < 2) {
      setError("Choose nickname from atleast 2 charachters");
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
      setError("Choose nickname from atleast 2 charachters");
      return;
    }
    setError("");
    router.push("/scan");
  };

  return (
    <View style={styles.container}>
      <Text>Welcome bij WYA</Text>
      <Text>user id : {userId}</Text>
      <Text>Ever lost your friends at a party, not anymore!</Text>
      <TextInput
        style={styles.input}
        onChangeText={(nickname) => setNickname(nickname)}
        value={nickname}
        placeholder="Your nickname"
        placeholderTextColor="gray"
      />
      <Button title="New crew" onPress={handleCreate} />
      <Button title="Join crew" onPress={handleJoin} />

      <Text>{error}</Text>
      <Text>{crew?.code}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  links: {
    fontSize: 40,
    color: "blue",
  },
  input: {
    width: 250,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 8,
    padding: 12,
    color: "black",
  },
});

export default Index;
