import { Button, Linking, Text, View } from "react-native";

interface PermissonProp {
  message: string;
  onRetry: () => void;
}

const PermissionNotice = ({ message, onRetry }: PermissonProp) => {
  return (
    <View>
      <Text>{message}</Text>
      <Button onPress={onRetry} title="Try again" />
      <Button onPress={() => Linking.openSettings()} title="Open settings" />
    </View>
  );
};

export default PermissionNotice;
