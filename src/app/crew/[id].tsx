import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const Compass = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={styles.container}>
      <Text>Welcome Crewmember {id}</Text>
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

export default Compass;
