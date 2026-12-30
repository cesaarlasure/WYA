import useSmoothRotation from "@/hooks/useSmoothRotation";
import { colors, fonts } from "@/theme";
import { Animated } from "react-native";
import Svg, { Circle, Path, Text } from "react-native-svg";

interface CompassDialProps {
  size: number;
  rotation: number;
  showLetters: boolean;
}

const center = 163;
const radius = 161;

const getTicks = (step: number, length: number) => {
  let path = "";
  for (let angle = 0; angle < 360; angle += step) {
    const x = Math.sin((angle * Math.PI) / 180);
    const y = Math.cos((angle * Math.PI) / 180);
    path += `M${center + x * radius} ${center - y * radius}`;
    path += `L${center + x * (radius - length)} ${center - y * (radius - length)}`;
  }
  return path;
};

const smallTicks = getTicks(5, 7);
const mediumTicks = getTicks(30, 13);
const bigTicks = getTicks(90, 18);

const letterProps = {
  fontSize: 16,
  fontFamily: fonts.semiBold,
  textAnchor: "middle",
} as const;

const CompassDial = ({ size, rotation, showLetters }: CompassDialProps) => {
  const rotate = useSmoothRotation(rotation);

  return (
    <Animated.View style={{ transform: [{ rotate: rotate }] }}>
      <Svg width={size} height={size} viewBox="0 0 326 326">
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={colors.line}
        />
        <Path d={smallTicks} stroke={colors.muted} strokeWidth={1} />
        <Path d={mediumTicks} stroke={colors.muted} strokeWidth={1.25} />
        <Path d={bigTicks} stroke={colors.text} strokeWidth={2} />
        {showLetters && (
          <>
            <Text x={163} y={42} fill={colors.text} {...letterProps}>
              N
            </Text>
            <Text x={290} y={169} fill={colors.muted} {...letterProps}>
              E
            </Text>
            <Text x={163} y={296} fill={colors.muted} {...letterProps}>
              S
            </Text>
            <Text x={36} y={169} fill={colors.muted} {...letterProps}>
              W
            </Text>
          </>
        )}
      </Svg>
    </Animated.View>
  );
};

export default CompassDial;
