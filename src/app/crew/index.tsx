import MemberCard from "@/components/MemberCard";
import { CrewContext } from "@/context/CrewContext";
import { router } from "expo-router";
import { useContext } from "react";
import { Alert, Button, FlatList, StyleSheet, Text, View } from "react-native";

const Crew = () => {
  const { crew, members, leaveCrew } = useContext(CrewContext);

  const handleLeave = async () => {
    try {
      await leaveCrew();
    } catch (error) {
      Alert.alert("Leaving the crew failed");
    }
  };

  const openCompass = (id: string) => {
    router.push(`/crew/${id}`);
  };

  return (
    <View style={styles.container}>
      <Text>Welcome to the crew page</Text>
      <FlatList
        style={styles.list}
        data={members}
        renderItem={({ item }) => (
          <MemberCard member={item} onPress={openCompass} />
        )}
        keyExtractor={(item) => item.id}
      />
      <Text>{crew?.code}</Text>
      <Text>{members.length}</Text>
      <Button title="Leave Crew" onPress={handleLeave} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
  },
  list: {
    flexGrow: 0,
  },
  links: {
    fontSize: 40,
    color: "blue",
  },
});

export default Crew;
