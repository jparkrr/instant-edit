import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  Platform,
  ScrollView,
} from "react-native";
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
  const [selectedExampleImage, setSelectedExampleImage] = useState<
    string | null
  >(null);

  // Example images mapping
  const exampleImages = useMemo(
    () => ({
      "1": require("../assets/examples/image_1.jpg"),
      "2": require("../assets/examples/image_2.jpg"),
      "3": require("../assets/examples/image_3.jpg"),
      "4": require("../assets/examples/image_4.jpg"), // zImage-input-2025-09-07T19:08:09.214Z
      "5": require("../assets/examples/image_5.jpg"),
      "6": require("../assets/examples/image_6.jpg"),
      "7": require("../assets/examples/image_7.jpg"),
      "8": require("../assets/examples/image_8.jpg"),
      "9": require("../assets/examples/image_9.jpg"),
      "0": require("../assets/examples/image_10.jpg"),
    }),
    []
  );

  // Load example image
  const loadExampleImage = useCallback(
    (imageKey: string) => {
      console.log(`🖼️ Loading example image: ${imageKey}`);

      const imageSource = exampleImages[imageKey as keyof typeof exampleImages];
      if (!imageSource) {
        console.log(`❌ No image source found for key: ${imageKey}`);
        return;
      }

      console.log(`✅ Found image source for key: ${imageKey}`, imageSource);

      // Use the require result directly - expo-image handles asset resolution
      setSelectedExampleImage(imageSource);

      // Set a special identifier for the picture screen to detect
      const exampleId = `example:${imageKey}`;
      console.log(`📝 Setting base64 to: ${exampleId}`);
      setBase64(exampleId);

      console.log(`🎯 Example image ${imageKey} loaded successfully`);
    },
    [exampleImages, setBase64]
  );

  // Render thumbnail gallery
  const renderThumbnailGallery = () => {
    if (selectedExampleImage) return null;

    return (
      <View style={styles.thumbnailContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.thumbnailScrollContent}
        >
          {Object.entries(exampleImages).map(([key, imageSource]) => (
            <Pressable
              key={key}
              onPress={() => loadExampleImage(key)}
              style={styles.thumbnailWrapper}
            >
              <Image
                source={imageSource}
                style={styles.thumbnail}
                contentFit="cover"
              />
            </Pressable>
          ))}
        </ScrollView>
      </View>
    );
  };

  // Handle keyboard input
  useEffect(() => {
    if (Platform.OS === "web") {
      const handleKeyPress = (event: KeyboardEvent) => {
        const key = event.key;
        if (key >= "0" && key <= "9") {
          loadExampleImage(key);
        }
      };

      window.addEventListener("keydown", handleKeyPress);
      return () => window.removeEventListener("keydown", handleKeyPress);
    }
  }, [loadExampleImage]);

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
    // If we have a selected example image, use it directly
    if (selectedExampleImage) {
      router.push("/picture");
      return;
    }

    // Otherwise, take a photo with the camera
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
    // If we have a selected example image, show it instead of camera
    if (selectedExampleImage) {
      return (
        <View style={styles.camera}>
          <Image
            source={selectedExampleImage}
            style={styles.exampleImage}
            contentFit="cover"
          />
          <View style={styles.shutterContainer}>
            <Pressable
              onPress={() => {
                setSelectedExampleImage(null);
                setBase64("");
              }}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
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
            <View style={{ width: 32 }} />
          </View>
        </View>
      );
    }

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
          {Platform.OS === "web" ? (
            <View />
          ) : (
            <Pressable onPress={toggleFacing}>
              <FontAwesome6 name="rotate-left" size={32} color="white" />
            </Pressable>
          )}
        </View>
      </CameraView>
    );
  };

  return (
    <View style={styles.container}>
      {renderThumbnailGallery()}
      {renderCamera()}
    </View>
  );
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
    width: Platform.select({ web: "100%", default: "100%" }),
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
  exampleImage: {
    flex: 1,
    width: "100%",
  },
  clearButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  clearButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
  },
  exampleIndicator: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  exampleIndicatorText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
  thumbnailContainer: {
    position: "absolute",
    top: Platform.select({ ios: 60, android: 40, web: 20 }),
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    paddingVertical: 8,
  },
  thumbnailScrollContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  thumbnailWrapper: {
    alignItems: "center",
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
});
