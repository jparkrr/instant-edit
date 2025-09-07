import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View, Platform } from "react-native";
import { useImage } from "../contexts/ImageContext";
import { Image } from "expo-image";
import AnimatedGlow, { type GlowEvent } from "react-native-animated-glow";
import { rainbowButton } from "../effects/rainbowButton";

export default function Index() {
  const [permission, requestPermission] = useCameraPermissions();
  const ref = useRef<CameraView>(null);
  const [facing, setFacing] = useState<CameraType>("back");
  const router = useRouter();
  const { setBase64 } = useImage();
  const [glowState, setGlowState] = useState<GlowEvent>("default");
  const isHovered = useRef(false);

  if (!permission) {
    return null;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Image
          source={require("../assets/icon-1024.png")}
          style={{ width: 300, height: 300 }}
        />
        <Text
          style={{
            color: "white",
            fontSize: 20,
            marginTop: 20,
            marginBottom: 50,
          }}
        >
          Instant Edit
        </Text>
        <AnimatedGlow preset={rainbowButton} activeState={glowState}>
          <Pressable
            onPress={requestPermission}
            onPressIn={() => setGlowState("press")}
            onPressOut={() =>
              setGlowState(isHovered.current ? "hover" : "default")
            }
            onHoverIn={() => {
              isHovered.current = true;
              if (glowState !== "press") setGlowState("hover");
            }}
            onHoverOut={() => {
              isHovered.current = false;
              if (glowState !== "press") setGlowState("default");
            }}
          >
            <View style={styles.permissionButton}>
              <Text style={styles.permissionButtonText}>
                Grant Camera Permissions
              </Text>
            </View>
          </Pressable>
        </AnimatedGlow>
      </View>
    );
  }

  const takePicture = async () => {
    const photo = await ref.current?.takePictureAsync({ base64: true });
    const prefix = Platform.select({
      default: "data:image/jpg;base64,",
      web: "",
    });
    setBase64(prefix + photo!.base64!);
    router.push("/picture");
  };

  const toggleFacing = () => {
    setFacing((prev) => (prev === "back" ? "front" : "back"));
  };

  const renderCamera = () => {
    return (
      <CameraView
        style={styles.camera}
        ref={ref}
        facing={facing}
        responsiveOrientationWhenOrientationLocked
      >
        <View style={styles.shutterContainer}>
          <View style={{ width: 32 }} />
          <Pressable onPress={takePicture}>
            {({ pressed }) => (
              <View
                style={[
                  styles.shutterBtn,
                  {
                    opacity: pressed ? 0.5 : 1,
                  },
                ]}
              >
                <View style={styles.shutterBtnInner} />
              </View>
            )}
          </Pressable>
          <Pressable onPress={toggleFacing}>
            <FontAwesome6 name="rotate-left" size={32} color="white" />
          </Pressable>
        </View>
      </CameraView>
    );
  };

  return <View style={styles.container}>{renderCamera()}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  camera: {
    flex: 1,
    width: Platform.select({ web: "80%", default: "100%" }),
  },
  shutterContainer: {
    position: "absolute",
    bottom: 44,
    left: 0,
    width: "100%",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 30,
  },
  shutterBtn: {
    backgroundColor: "transparent",
    borderWidth: 5,
    borderColor: "white",
    width: 85,
    height: 85,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  shutterBtnInner: {
    width: 70,
    height: 70,
    borderRadius: 50,
    backgroundColor: "white",
  },
  permissionButton: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    backgroundColor: "#000",
    borderRadius: 30,
  },
  permissionButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
});
