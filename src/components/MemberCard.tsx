import { colors, fonts } from "@/theme";
import { CrewMember } from "@/types";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface MemberCardProps {
  member: CrewMember;
  onPress: (id: string) => void;
  distance: number | null;
}

const MemberCard = ({ member, onPress, distance }: MemberCardProps) => {
  return (
    <Pressable style={styles.card} onPress={() => onPress(member.id)}>
      <View style={[styles.avatar, { backgroundColor: member.color }]}>
        <Text style={styles.initial}>
          {member.nickname.charAt(0).toUpperCase()}
        </Text>
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {member.nickname}
      </Text>
      {distance === null ? (
        <Text style={styles.noLocation}>No location yet</Text>
      ) : (
        <Text style={styles.distance}>{Math.round(distance)} m</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    height: 70,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingLeft: 14,
    paddingRight: 18,
    borderRadius: 18,
    backgroundColor: colors.surface,
  },
  avatar: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 21,
  },
  initial: {
    color: colors.background,
    fontFamily: fonts.bold,
    fontSize: 17,
  },
  name: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.semiBold,
    fontSize: 17,
  },
  distance: {
    color: colors.text,
    fontFamily: fonts.semiBold,
    fontSize: 17,
  },
  noLocation: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 15,
  },
});

export default MemberCard;
