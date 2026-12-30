import CrewCodeCard from "@/components/CrewCodeCard";
import MemberCard from "@/components/MemberCard";
import PermissionNotice from "@/components/PermissionNotice";
import { CrewContext } from "@/context/CrewContext";
import { getDistance } from "@/lib/geo";
import { CrewMember } from "@/types";
import { router } from "expo-router";
import { useContext } from "react";
import { Alert, Button, FlatList, StyleSheet, Text, View } from "react-native";

const Crew = () => {
  const {
    crew,
    members,
    leaveCrew,
    position,
    userId,
    locationDenied,
    retryLocation,
  } = useContext(CrewContext);

  const friends = members.filter((member) => member.id !== userId);

  const getFriendDistance = (member: CrewMember) => {
    if (
      position === null ||
      member.latitude === null ||
      member.longitude === null
    ) {
      return null;
    }
    return getDistance(position, {
      latitude: member.latitude,
      longitude: member.longitude,
    });
  };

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
      {locationDenied && (
        <PermissionNotice
          message="Location required for the compass"
          onRetry={retryLocation}
        />
      )}
      <FlatList
        style={styles.list}
        data={friends}
        renderItem={({ item }) => (
          <MemberCard
            member={item}
            onPress={openCompass}
            distance={getFriendDistance(item)}
          />
        )}
        keyExtractor={(item) => item.id}
      />
      <Text>{crew && <CrewCodeCard code={crew.code} />}</Text>
      <Text>{members.length}</Text>
      <Text>{position?.latitude}</Text>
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
