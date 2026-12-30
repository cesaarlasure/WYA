import { useEffect, useRef, useState } from "react";
import { Animated, Easing } from "react-native";

const useSmoothRotation = (rotation: number) => {
  const [animatedRotation] = useState(() => new Animated.Value(rotation));
  const lastRotation = useRef<number>(rotation);

  useEffect(() => {
    let difference = (rotation - lastRotation.current) % 360;
    if (difference > 180) {
      difference -= 360;
    }
    if (difference < -180) {
      difference += 360;
    }
    lastRotation.current += difference;

    Animated.timing(animatedRotation, {
      toValue: lastRotation.current,
      duration: 100,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  }, [rotation, animatedRotation]);

  return animatedRotation.interpolate({
    inputRange: [0, 360],
    outputRange: ["0deg", "360deg"],
  });
};

export default useSmoothRotation;
