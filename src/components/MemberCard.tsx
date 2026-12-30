import { CrewMember } from "@/types";
import { Pressable, StyleSheet, Text } from "react-native";

interface MemberProp {
  member: CrewMember;
  onPress: (id: string) => void;
}

const MemberCard = ({ member, onPress }: MemberProp) => {
  return (
    <Pressable style={styles.card} onPress={() => onPress(member.id)}>
      <Text style={[styles.name, { color: member.color }]}>
        {member.nickname}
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
});

export default MemberCard;
