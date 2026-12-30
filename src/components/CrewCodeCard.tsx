import { colors, fonts } from "@/theme";
import { StyleSheet, Text, View } from "react-native";
import QRCode from "react-native-qrcode-svg";

interface CrewCodeCardProps {
  code: string;
}

const CrewCodeCard = ({ code }: CrewCodeCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.qr}>
        <QRCode value={code} size={96} />
      </View>
      <View>
        <Text style={styles.label}>Crew code</Text>
        <Text style={styles.code}>{code}</Text>
        <Text style={styles.hint}>Let friends scan this</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    padding: 18,
    borderRadius: 20,
    backgroundColor: colors.surface,
  },
  qr: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: "white",
  },
  label: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 15,
  },
  code: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 30,
    letterSpacing: 3,
  },
  hint: {
    marginTop: 4,
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
});

export default CrewCodeCard;
