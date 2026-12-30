import { StyleSheet } from "react-native";

export const colors = {
  background: "#10151D",
  surface: "#19212C",
  line: "#2C3746",
  text: "#E9EDF3",
  muted: "#97A4B5",
  accent: "#AFC4E6",
  error: "#E39A8D",
};

export const fonts = {
  regular: "Figtree_400Regular",
  medium: "Figtree_500Medium",
  semiBold: "Figtree_600SemiBold",
  bold: "Figtree_700Bold",
};

export const sharedStyles = StyleSheet.create({
  button: {
    height: 54,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 16,
    backgroundColor: colors.accent,
  },
  buttonText: {
    color: colors.background,
    fontFamily: fonts.semiBold,
    fontSize: 17,
  },
  secondaryButton: {
    borderColor: colors.line,
    backgroundColor: "transparent",
  },
  secondaryButtonText: {
    color: colors.text,
  },
  label: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 15,
  },
  input: {
    height: 54,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 16,
    backgroundColor: colors.background,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 17,
  },
  error: {
    marginBottom: 6,
    color: colors.error,
    fontFamily: fonts.regular,
    fontSize: 15,
    textAlign: "center",
  },
});
