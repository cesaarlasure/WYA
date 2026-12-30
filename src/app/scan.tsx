import { CrewContext } from "@/context/CrewContext";
import { Link } from "expo-router";
import { useContext, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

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
      <Text>Scan the qr code</Text>n
      <Link style={styles.links} href="/crew">
        crew
      </Link>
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
});

export default Scan;
