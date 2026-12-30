import { Text, View } from "react-native";
import QRCode from "react-native-qrcode-svg";

interface CrewCodeCardProps {
  code: string;
}

const CrewCodeCard = ({ code }: CrewCodeCardProps) => {
  return (
    <View>
      <QRCode value={code} size={160} />
      <Text>{code}</Text>
    </View>
  );
};

export default CrewCodeCard;
