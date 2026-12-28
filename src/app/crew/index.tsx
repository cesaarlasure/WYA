import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const Crew = () => {
  return (
    <View style={styles.container}>
      <Text>Welcome to the crew page</Text>
      <Link style={styles.links} href="/crew/1">
        crew1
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

export default Crew;
