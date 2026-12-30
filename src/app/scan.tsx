import PermissionNotice from "@/components/PermissionNotice";
import { CrewContext } from "@/context/CrewContext";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useContext, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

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
    <View style={styles.container}>
      <Text>Scan the qr code</Text>
      {permission?.granted && (
        <CameraView
          style={{ width: 250, height: 250 }}
          barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
          onBarcodeScanned={
            scanned ? undefined : ({ data }) => handleScan(data)
          }
        />
      )}
      {permission && !permission.granted && (
        <PermissionNotice
          onRetry={requestPermission}
          message="Camera required to scan"
        />
      )}
      {scanned && (
        <Button title="Scan Again" onPress={() => setScanned(false)} />
      )}
      <TextInput
        style={styles.input}
        placeholder="Code"
        placeholderTextColor="gray"
        value={code}
        onChangeText={setCode}
        maxLength={5}
        autoCapitalize="characters"
      />
      <Button title="Join" onPress={() => handleJoin(code.trim())} />
      <Text>{error}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  links: {
    fontSize: 40,
    color: "blue",
  },
  input: {
    width: 250,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 8,
    padding: 12,
    color: "black",
  },
});

export default Scan;
