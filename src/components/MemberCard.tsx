import { CrewMember } from "@/types";
import { Pressable, StyleSheet, Text } from "react-native";

interface MemberProp {
  member: CrewMember;
  onPress: (id: string) => void;
  distance: number | null;
}

const MemberCard = ({ member, onPress, distance }: MemberProp) => {
  return (
    <Pressable style={styles.card} onPress={() => onPress(member.id)}>
      <Text style={[styles.name, { color: member.color }]}>
        {member.nickname}
      </Text>
      <Text style={styles.distance}>
        {distance === null ? "-" : `${Math.round(distance)}m`}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 300,
    padding: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: "#2A2740",
    borderRadius: 16,
    backgroundColor: "#16131F",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  distance: {
    color: "#F5F3FF",
    fontSize: 14,
  },
});

export default MemberCard;
