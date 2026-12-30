import { colors, fonts, sharedStyles } from "@/theme";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

interface PermissionNoticeProps {
  message: string;
  onRetry: () => void;
}

const PermissionNotice = ({ message, onRetry }: PermissionNoticeProps) => {
  return (
    <View style={styles.card}>
      <Text style={styles.message}>{message}</Text>
      <View style={styles.buttons}>
        <Pressable
          style={[sharedStyles.button, styles.button]}
          onPress={() => Linking.openSettings()}
        >
          <Text style={sharedStyles.buttonText}>Open settings</Text>
        </Pressable>
        <Pressable
          style={[
            sharedStyles.button,
            sharedStyles.secondaryButton,
            styles.button,
          ]}
          onPress={onRetry}
        >
          <Text
            style={[sharedStyles.buttonText, sharedStyles.secondaryButtonText]}
          >
            Try again
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: 16,
    padding: 18,
    borderRadius: 20,
    backgroundColor: colors.surface,
  },
  message: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 23,
    textAlign: "center",
  },
  buttons: {
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
    paddingHorizontal: 8,
  },
});

export default PermissionNotice;
