import { CrewContext } from "@/context/CrewContext";
import { Link } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";

const Index = () => {
  const { userId } = useContext(CrewContext);
  return (
    <View style={styles.container}>
      <Text>Welcome bij WYA</Text>
      <Text>user id : {userId}</Text>
      <Text>Ever lost your friends at a party, not anymore!</Text>
      <Link style={styles.links} href="/scan">
        Scan
      </Link>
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

export default Index;
