import { Magnetometer } from "expo-sensors";
import { useEffect, useState } from "react";

const useHeading = () => {
  const [heading, setHeading] = useState<number | null>(null);
  useEffect(() => {
    Magnetometer.setUpdateInterval(50);
    let smoothX = 0;
    let smoothY = 0;
    const subscription = Magnetometer.addListener(({ x, y }) => {
      smoothX = smoothX * 0.7 + x * 0.3;
      smoothY = smoothY * 0.7 + y * 0.3;
      const degrees = Math.atan2(-smoothX, smoothY) * (180 / Math.PI);
      setHeading((degrees + 360) % 360);
    });
    return () => subscription.remove();
  }, []);
  return heading;
};

export default useHeading;
