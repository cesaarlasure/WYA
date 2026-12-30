import useSmoothRotation from "@/hooks/useSmoothRotation";
import { Animated } from "react-native";
import Svg, { Path } from "react-native-svg";

interface CompassArrowProps {
  rotation: number;
  color: string;
}

const CompassArrow = ({ rotation, color }: CompassArrowProps) => {
  const rotate = useSmoothRotation(rotation);

  return (
    <Animated.View style={{ transform: [{ rotate: rotate }] }}>
      <Svg width={170} height={170} viewBox="0 0 200 200">
        <Path
          d="M100 14L160 176L100 142L40 176Z"
          fill={color}
          stroke={color}
          strokeWidth={8}
          strokeLinejoin="round"
        />
      </Svg>
    </Animated.View>
  );
};

export default CompassArrow;
