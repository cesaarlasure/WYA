import CrewCodeCard from "@/components/CrewCodeCard";
import Logo from "@/components/Logo";
import MemberCard from "@/components/MemberCard";
import PermissionNotice from "@/components/PermissionNotice";
import { CrewContext } from "@/context/CrewContext";
import { getDistance } from "@/lib/geo";
import { colors, fonts } from "@/theme";
import { CrewMember } from "@/types";
import { router } from "expo-router";
import { useContext } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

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
      <View style={styles.header}>
        <Logo width={73} />
        <Pressable style={styles.leaveButton} onPress={handleLeave}>
          <Text style={styles.leaveText}>Leave crew</Text>
        </Pressable>
      </View>
      {crew && <CrewCodeCard code={crew.code} />}
      {locationDenied && (
        <PermissionNotice
          message="Location required for the compass"
          onRetry={retryLocation}
        />
      )}
      <Text style={styles.title}>Your friends</Text>
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContent}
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    paddingTop: 52,
    paddingHorizontal: 24,
    backgroundColor: colors.background,
  },
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leaveButton: {
    height: 48,
    justifyContent: "center",
  },
  leaveText: {
    color: colors.muted,
    fontFamily: fonts.medium,
    fontSize: 15,
  },
  title: {
    marginTop: 12,
    color: colors.text,
    fontFamily: fonts.semiBold,
    fontSize: 20,
  },
  list: {
    flex: 1,
  },
  listContent: {
    gap: 10,
    paddingBottom: 60,
  },
});

export default Crew;
