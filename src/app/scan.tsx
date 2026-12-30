import { CrewContext } from "@/context/CrewContext";
import { useContext, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const Scan = () => {
  const { crew, joinCrew } = useContext(CrewContext);

  const [code, setCode] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleJoin = async () => {
    if (code.trim().length !== 5) {
      setError("The code is not correct");
      return;
    }
    setError("");
    try {
      await joinCrew(code.trim());
    } catch (error) {
      setError((error as Error).message);
    }
  };
  return (
    <View style={styles.container}>
      <Text>Scan the qr code</Text>
      <TextInput
        style={styles.input}
        placeholder="Code"
        placeholderTextColor="gray"
        value={code}
        onChangeText={setCode}
        maxLength={5}
        autoCapitalize="characters"
      />
      <Button title="Join" onPress={handleJoin} />
      <Text>{error}</Text>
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

export default Scan;
