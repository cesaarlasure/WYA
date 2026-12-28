import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const Scan = () => {
  return (
    <View style={styles.container}>
      <Text>Scan the qr code</Text>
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
