import { CrewContext } from "@/context/CrewContext";
import { useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";

const Compass = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { members } = useContext(CrewContext);
  const member = members.find((m) => m.id === id);
  return (
    <View style={styles.container}>
      <Text>Welcome Crewmember {member?.nickname}</Text>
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
