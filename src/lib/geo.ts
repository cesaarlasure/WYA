import { Position } from "@/types";

const earthRadius = 6371000;

const toRadians = (degrees: number): number => {
  return (degrees * Math.PI) / 180;
};
// formule van internet gehaalt (aarde is rond)
export const getDistance = (from: Position, to: Position): number => {
  const latitudeDifference = toRadians(to.latitude - from.latitude);
  const longitudeDifference = toRadians(to.longitude - from.longitude);

  const a =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(toRadians(from.latitude)) *
      Math.cos(toRadians(to.latitude)) *
      Math.sin(longitudeDifference / 2) ** 2;

  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};
