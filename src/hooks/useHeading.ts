import { Magnetometer } from "expo-sensors";
import { useEffect, useState } from "react";

const useHeading = () => {
  const [heading, setHeading] = useState<number | null>(null);
  useEffect(() => {
    Magnetometer.setUpdateInterval(50);
    let smoothX = 0;
    let smoothY = 0;
    const subscription = Magnetometer.addListener(({ x, y }) => {
      smoothX = smoothX * 0.8 + x * 0.2;
      smoothY = smoothY * 0.8 + y * 0.2;
      const degrees = Math.atan2(-smoothX, smoothY) * (180 / Math.PI);
      setHeading((degrees + 360) % 360);
    });
    return () => subscription.remove();
  }, []);
  return heading;
};

export default useHeading;
