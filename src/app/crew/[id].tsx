import CompassArrow from "@/components/CompassArrow";
import { CrewContext } from "@/context/CrewContext";
import useHeading from "@/hooks/useHeading";
import { getBearing, getDistance } from "@/lib/geo";
import { useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";

const Compass = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { members, position } = useContext(CrewContext);
  const heading = useHeading();
  const member = members.find((m) => m.id === id);
  if (
    !member ||
    !position ||
    member.latitude === null ||
    member.longitude === null
  ) {
    return (
      <View>
        <Text>No location yet</Text>
      </View>
    );
  }
  const memberPosition = {
    latitude: member.latitude,
    longitude: member.longitude,
  };
  const bearing = getBearing(position, memberPosition);
  const distance = getDistance(position, memberPosition);
  const rotation = heading === null ? bearing : bearing - heading;
  return (
    <View style={styles.container}>
      <Text>Welcome Crewmember {member.nickname}</Text>
      <CompassArrow rotation={rotation} color={member.color} />
      <Text>{Math.round(distance)}m</Text>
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
