import CompassArrow from "@/components/CompassArrow";
import CompassDial from "@/components/CompassDial";
import LocationOffIcon from "@/components/LocationOffIcon";
import PermissionNotice from "@/components/PermissionNotice";
import { CrewContext } from "@/context/CrewContext";
import useHeading from "@/hooks/useHeading";
import { getBearing, getDistance } from "@/lib/geo";
import { colors, fonts } from "@/theme";
import { useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";

const Compass = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { members, position, locationDenied, retryLocation } =
    useContext(CrewContext);
  const heading = useHeading();
  const member = members.find((m) => m.id === id);
  if (locationDenied) {
    return (
      <View style={styles.container}>
        <View style={styles.center}>
          <LocationOffIcon />
          <Text style={styles.title}>Your location is off</Text>
        </View>
        <PermissionNotice
          message="WYA needs your location to point you to your friends."
          onRetry={retryLocation}
        />
      </View>
    );
  }
  if (
    !member ||
    !position ||
    member.latitude === null ||
    member.longitude === null
  ) {
    return (
      <View style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.text}>No location yet</Text>
        </View>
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
      <View style={styles.compass}>
        <View style={styles.dial}>
          <CompassDial
            size={326}
            rotation={heading === null ? 0 : -heading}
            showLetters={true}
          />
        </View>
        <CompassArrow rotation={rotation} color={member.color} />
      </View>
      <View>
        <Text style={styles.distance}>{Math.round(distance)} m</Text>
        <Text style={styles.text}>to {member.nickname}</Text>
      </View>
      <Text style={styles.hint}>Hold your phone flat</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingTop: 32,
    paddingHorizontal: 24,
    paddingBottom: 56,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 26,
  },
  title: {
    color: colors.text,
    fontFamily: fonts.semiBold,
    fontSize: 24,
  },
  compass: {
    height: 326,
    alignItems: "center",
    justifyContent: "center",
  },
  dial: {
    position: "absolute",
  },
  distance: {
    color: colors.text,
    fontFamily: fonts.semiBold,
    fontSize: 76,
    letterSpacing: -2,
    textAlign: "center",
  },
  text: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: "center",
  },
  hint: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 15,
    textAlign: "center",
  },
});

export default Compass;
