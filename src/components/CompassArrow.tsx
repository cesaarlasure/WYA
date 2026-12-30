import { StyleSheet, Text } from "react-native";

interface CompassArrowProp {
  rotation: number;
  color: string;
}

const CompassArrow = ({ rotation, color }: CompassArrowProp) => {
  return (
    <Text
      style={[
        styles.arrow,
        { color: color, transform: [{ rotate: `${rotation}deg` }] },
      ]}
    >
      ↑
    </Text>
  );
};

const styles = StyleSheet.create({
  arrow: {
    fontSize: 120,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default CompassArrow;
