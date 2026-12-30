import { View } from "react-native";
import Svg, { Path } from "react-native-svg";

interface CompassArrowProps {
  rotation: number;
  color: string;
}

const CompassArrow = ({ rotation, color }: CompassArrowProps) => {
  return (
    <View style={{ transform: [{ rotate: `${rotation}deg` }] }}>
      <Svg width={170} height={170} viewBox="0 0 200 200">
        <Path
          d="M100 14L160 176L100 142L40 176Z"
          fill={color}
          stroke={color}
          strokeWidth={8}
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
};

export default CompassArrow;
