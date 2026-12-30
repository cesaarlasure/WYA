import { colors } from "@/theme";
import { StyleSheet, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

const LocationOffIcon = () => {
  return (
    <View style={styles.circle}>
      <Svg width={48} height={48} viewBox="0 0 48 48" fill="none">
        <Path
          d="M24 43s14-12.5 14-23a14 14 0 1 0-28 0c0 10.5 14 23 14 23z"
          stroke={colors.accent}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <Circle
          cx={24}
          cy={20}
          r={5}
          stroke={colors.accent}
          strokeWidth={2.5}
        />
        <Path
          d="M7 7l34 34"
          stroke={colors.error}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  circle: {
    width: 104,
    height: 104,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 52,
    backgroundColor: colors.surface,
  },
});

export default LocationOffIcon;
