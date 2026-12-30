import PermissionNotice from "@/components/PermissionNotice";
import { CrewContext } from "@/context/CrewContext";
import { colors, fonts, sharedStyles } from "@/theme";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useContext, useState } from "react";
import {
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Svg, { Path } from "react-native-svg";

const Scan = () => {
  const { joinCrew } = useContext(CrewContext);
  const [code, setCode] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [permission, requestPermission] = useCameraPermissions({
    request: true,
  });
  const [scanned, setScanned] = useState<boolean>(false);

  const handleJoin = async (crewCode: string) => {
    if (crewCode.length !== 5) {
      setError("The code is not correct");
      return;
    }
    setError("");
    try {
      await joinCrew(crewCode);
    } catch (error) {
      setError((error as Error).message);
    }
  };

  const handleScan = (data: string) => {
    setScanned(true);
    handleJoin(data);
  };
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
      keyboardVerticalOffset={100}
    >
      {permission?.granted && (
        <View style={styles.camera}>
          <CameraView
            style={StyleSheet.absoluteFill}
            barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
            onBarcodeScanned={
              scanned ? undefined : ({ data }) => handleScan(data)
            }
          />
          <Svg
            style={styles.corners}
            width={250}
            height={250}
            viewBox="0 0 250 250"
          >
            <Path
              d="M2 56V20a18 18 0 0 1 18-18H56M194 2H230a18 18 0 0 1 18 18V56M248 194V230a18 18 0 0 1-18 18H194M56 248H20a18 18 0 0 1-18-18V194"
              fill="none"
              stroke={colors.accent}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </Svg>
        </View>
      )}
      {permission && !permission.granted && (
        <PermissionNotice
          onRetry={requestPermission}
          message="Camera required to scan"
        />
      )}
      {scanned ? (
        <Pressable
          style={[sharedStyles.button, sharedStyles.secondaryButton]}
          onPress={() => setScanned(false)}
        >
          <Text
            style={[sharedStyles.buttonText, sharedStyles.secondaryButtonText]}
          >
            Scan again
          </Text>
        </Pressable>
      ) : (
        <Text style={styles.hint}>
          Point your camera at the QR code of your crew.
        </Text>
      )}
      <View style={styles.form}>
        <Text style={sharedStyles.label}>Or type the code</Text>
        <TextInput
          style={[sharedStyles.input, styles.input]}
          placeholder="Code"
          placeholderTextColor={colors.muted}
          value={code}
          onChangeText={setCode}
          maxLength={5}
          autoCapitalize="characters"
        />
        {error !== "" && <Text style={sharedStyles.error}>{error}</Text>}
        <Pressable
          style={sharedStyles.button}
          onPress={() => handleJoin(code.trim())}
        >
          <Text style={sharedStyles.buttonText}>Join</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 18,
    paddingTop: 16,
    paddingHorizontal: 24,
    backgroundColor: colors.background,
  },
  camera: {
    flex: 1,
    maxHeight: 342,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    backgroundColor: colors.surface,
    overflow: "hidden",
  },
  corners: {
    position: "absolute",
  },
  hint: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: "center",
  },
  form: {
    gap: 12,
    marginTop: "auto",
    paddingBottom: 64,
  },
  input: {
    height: 60,
    marginBottom: 6,
    backgroundColor: colors.surface,
    fontFamily: fonts.semiBold,
    fontSize: 24,
    letterSpacing: 8,
    textAlign: "center",
  },
});

export default Scan;
