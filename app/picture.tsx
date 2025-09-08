import { Image } from "expo-image";
import { useRouter } from "expo-router";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  TextInput,
  Alert,
  Platform,
} from "react-native";
import AnimatedGlow from "react-native-animated-glow";
import { intelligence } from "@/effects/intelligence";
import { listening } from "@/effects/listening";
import { useImage } from "../contexts/ImageContext";
import { useEffect, useCallback, useState, useMemo } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";
// expo-sharing will be dynamically imported for native platforms

// No need for additional TypeScript declarations - using built-in ShareData interface

export default function Picture() {
  const router = useRouter();
  const { base64 } = useImage();
  const [showInput, setShowInput] = useState(false);
  const [inputText, setInputText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedImage, setEditedImage] = useState<string | null>(null);

  // Example images mapping (same as in index.tsx)
  const exampleImages = useMemo(
    () => ({
      "1": require("../assets/examples/image_1.jpg"),
      "2": require("../assets/examples/image_2.jpg"),
      "3": require("../assets/examples/image_3.jpg"),
      "4": require("../assets/examples/image_4.jpg"),
      "5": require("../assets/examples/image_5.jpg"),
      "6": require("../assets/examples/image_6.jpg"),
      "7": require("../assets/examples/image_7.jpg"),
      "8": require("../assets/examples/image_8.jpg"),
      "9": require("../assets/examples/image_9.jpg"),
      "0": require("../assets/examples/image_10.jpg"),
    }),
    []
  );

  // Determine the image source once and reuse it
  const imageSource = useMemo(() => {
    if (editedImage) {
      return { uri: editedImage };
    }

    if (base64?.startsWith("example:")) {
      const exampleKey = base64.split(":")[1];
      return (
        exampleImages[exampleKey as keyof typeof exampleImages] || {
          uri: base64,
        }
      );
    }

    return { uri: base64 };
  }, [editedImage, base64, exampleImages]);

  const startSpeechRecognition = async () => {
    try {
      console.log("🎙️ Requesting speech recognition permissions...");
      const result =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();
      if (!result.granted) {
        console.log(
          "❌ Speech recognition permissions not granted, showing text input"
        );
        setShowInput(true);
        return;
      }

      console.log("✅ Permissions granted, starting speech recognition...");
      ExpoSpeechRecognitionModule.start({
        lang: "en-US",
        interimResults: true,
        continuous: false,
        addsPunctuation: true,
        contextualStrings: [
          "style",
          "filter",
          "effect",
          "color",
          "brightness",
          "contrast",
          "vintage",
          "modern",
          "artistic",
          "sepia",
          "black and white",
          "blur",
          "sharp",
          "warm",
          "cool",
          "saturated",
          "desaturated",
        ],
      });
    } catch (error) {
      console.error(
        "❌ Failed to start speech recognition, falling back to text input:",
        error
      );
      setShowInput(true);
    }
  };

  const handleScreenTap = () => {
    if (!hasStarted && !showInput && !isEditing && (base64 || editedImage)) {
      if (editedImage) {
        handleShare();
      } else {
        setHasStarted(true);
        startSpeechRecognition();
      }
    }
  };

  const handleSubmit = () => {
    if (inputText.trim()) {
      handleImageStyleRequest(inputText.trim());
      setInputText("");
      setShowInput(false);
      setHasStarted(false);
    }
  };

  const showTextInput = () => {
    setIsListening(false);
    setShowInput(true);
  };

  // Cleanup when screen loses focus
  useFocusEffect(
    useCallback(() => {
      console.log("🔍 useFocusEffect triggered, base64:", !!base64);

      // Reset state when screen comes into focus
      setShowInput(false);
      setInputText("");
      setIsListening(false);
      setHasStarted(false);

      // Cleanup function when screen loses focus
      return () => {
        console.log("🧹 Cleaning up speech recognition and input state");
        ExpoSpeechRecognitionModule.abort();
        setShowInput(false);
        setInputText("");
        setIsListening(false);
        setHasStarted(false);
      };
    }, [base64])
  );

  // Handle speech recognition events
  useSpeechRecognitionEvent("start", () => {
    console.log("🎤 Listening for your response...");
    setIsListening(true);
  });

  useSpeechRecognitionEvent("result", (event) => {
    const currentTranscript = event.results[0]?.transcript || "";

    // Process the final result when user finishes speaking
    if (event.isFinal && currentTranscript.trim()) {
      console.log("User wants the image to look like:", currentTranscript);
      handleImageStyleRequest(currentTranscript.trim());
      setIsListening(false);
      setHasStarted(false);
    }
  });

  useSpeechRecognitionEvent("end", () => {
    console.log("Speech recognition ended");
    setIsListening(false);
  });

  useSpeechRecognitionEvent("error", (event) => {
    console.log("Speech recognition error:", event.error, event.message);
    setIsListening(false);
    // Show text input as fallback on error
    setShowInput(true);
  });

  const handleShare = async () => {
    try {
      const imageToShare = editedImage || base64;
      if (!imageToShare) {
        Alert.alert("No Image", "No image available to share.", [
          { text: "OK" },
        ]);
        return;
      }

      if (Platform.OS === "web") {
        // Use native Web Share API on web
        if (navigator.share && imageToShare.startsWith("data:")) {
          // Convert base64 to File object for web sharing
          const response = await fetch(imageToShare);
          const blob = await response.blob();
          const webFile = new globalThis.File(
            [blob],
            `shared_image_${Date.now()}.jpg`,
            {
              type: "image/jpeg",
            }
          );

          await navigator.share({
            files: [webFile],
          });
        } else {
          Alert.alert(
            "Sharing Not Available",
            "Sharing is not supported in this browser.",
            [{ text: "OK" }]
          );
        }
      } else {
        // Dynamically import expo-sharing for native platforms
        const Sharing = await import("expo-sharing");

        const isAvailable = await Sharing.isAvailableAsync();
        if (!isAvailable) {
          Alert.alert(
            "Sharing Not Available",
            "Sharing is not available on this device.",
            [{ text: "OK" }]
          );
          return;
        }

        // For data URIs, we need to convert them to a file first
        if (imageToShare.startsWith("data:")) {
          // Dynamically import expo-file-system only for native platforms
          const { Paths, File } = await import("expo-file-system");

          // Create a temporary file from the base64 data
          const filename = `shared_image_${Date.now()}.jpg`;
          const file = new File(Paths.cache, filename);

          // Remove the data URL prefix and get the base64 data
          const base64Data = imageToShare.replace(
            /^data:image\/[a-z]+;base64,/,
            ""
          );

          // Convert base64 to binary data and write to file
          const binaryData = atob(base64Data);
          const bytes = new Uint8Array(binaryData.length);
          for (let i = 0; i < binaryData.length; i++) {
            bytes[i] = binaryData.charCodeAt(i);
          }

          file.create();
          await file.write(bytes);

          await Sharing.shareAsync(file.uri, {
            mimeType: "image/jpeg",
            dialogTitle: "Share your edited image",
          });
        } else {
          // For regular URIs, share directly
          await Sharing.shareAsync(imageToShare, {
            mimeType: "image/jpeg",
            dialogTitle: "Share your image",
          });
        }
      }
    } catch (error) {
      console.error("Error sharing image:", error);
      Alert.alert(
        "Share Failed",
        "Sorry, there was an error sharing your image. Please try again.",
        [{ text: "OK" }]
      );
    }
  };

  const handleImageStyleRequest = async (styleDescription: string) => {
    console.log("Processing image style request:", styleDescription);

    setIsEditing(true);

    try {
      // Don't worry about sending invalid things to the API for now
      const imageData = base64?.replace("data:image/jpeg;base64,", "") || "";

      const response = await fetch(
        "https://image-rating.jparkrr.workers.dev/edit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.EXPO_PUBLIC_SHARED_SECRET}`,
          },
          body: JSON.stringify({
            image: imageData,
            prompt: styleDescription,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.editedImage) {
        // Add data URL prefix if not present
        const editedImageData = result.editedImage.startsWith("data:")
          ? result.editedImage
          : `data:image/jpeg;base64,${result.editedImage}`;

        setEditedImage(editedImageData);
      } else {
        throw new Error("No edited image received");
      }
    } catch (error) {
      console.error("Error editing image:", error);
      Alert.alert(
        "Edit Failed",
        "Sorry, there was an error editing your image. Please try again.",
        [{ text: "OK" }]
      );
    } finally {
      setIsEditing(false);
    }
  };

  // Redirect to index if no image is available
  useEffect(() => {
    if (!base64) {
      // Use setTimeout to ensure router is ready
      const timer = setTimeout(() => {
        router.replace("/");
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [base64, router]);

  if (!base64) {
    return null; // Show nothing while redirecting
  }

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handleScreenTap}
      activeOpacity={0.9}
    >
      {isListening ? (
        <>
          <AnimatedGlow
            preset={listening}
            style={{ zIndex: 1, width: "100%", flex: 1 }}
          >
            <View />
          </AnimatedGlow>
          <Image
            source={imageSource}
            contentFit="contain"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: -4,
            }}
          />
        </>
      ) : isEditing ? (
        <>
          <AnimatedGlow
            preset={intelligence}
            style={{ zIndex: 1, width: "100%", flex: 1 }}
          >
            <View />
          </AnimatedGlow>
          <Image
            source={imageSource}
            contentFit="contain"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: -4,
            }}
          />
        </>
      ) : (
        <Image
          source={imageSource}
          contentFit="contain"
          style={{ width: "100%", height: "100%", zIndex: -4 }}
        />
      )}

      {!hasStarted && !showInput && !isEditing && (
        <View style={styles.instructionOverlay}>
          <Text style={styles.instructionText}>
            {editedImage
              ? "Tap anywhere to share"
              : "Tap anywhere to start voice interaction"}
          </Text>
        </View>
      )}

      {isEditing && (
        <View style={styles.editingOverlay}>
          <Text style={styles.editingText}>✨ Editing your image...</Text>
          <Text style={styles.editingSubtext}>
            This will take a few seconds
          </Text>
        </View>
      )}

      {isListening && (
        <View style={styles.listeningOverlay}>
          <Text style={styles.listeningText}>
            Listening until you stop talking
          </Text>
          <Text style={styles.listeningSubtext}>
            Describe how you want this image to look
          </Text>
          <TouchableOpacity
            style={styles.textFallbackButton}
            onPress={showTextInput}
          >
            <Text style={styles.textFallbackButtonText}>Use Text Instead</Text>
          </TouchableOpacity>
        </View>
      )}

      {showInput && (
        <View style={styles.inputOverlay}>
          <Text style={styles.inputLabel}>
            How do you want this image to look?
          </Text>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="e.g., vintage, black and white, brighter..."
            placeholderTextColor="#999"
            multiline
            autoFocus
            onSubmitEditing={handleSubmit}
          />
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={() => {
                setShowInput(false);
                setInputText("");
                setHasStarted(false);
              }}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.submitButton]}
              onPress={handleSubmit}
            >
              <Text style={styles.buttonText}>Apply Style</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Back button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        activeOpacity={0.7}
      >
        <Image
          source={require("../assets/icon-1024.png")}
          style={styles.backButtonIcon}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  instructionOverlay: {
    position: "absolute",
    bottom: 150,
    left: 20,
    right: 20,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  instructionText: {
    color: "#fff",
    fontSize: 20,
    textAlign: "center",
    fontWeight: "500",
  },
  listeningOverlay: {
    position: "absolute",
    top: 100,
    left: "auto",
    right: "auto",
    width: 300,
    backgroundColor: "rgba(11, 99, 11, 0.72)",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    zIndex: 10,
  },
  listeningText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 4,
  },
  listeningSubtext: {
    color: "#fff",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 12,
  },
  editingOverlay: {
    position: "absolute",
    top: 100,
    left: "auto",
    right: "auto",
    width: 300,
    backgroundColor: "rgba(10, 0, 149, 0.72)",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  editingText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 4,
  },
  editingSubtext: {
    color: "#fff",
    fontSize: 14,
    textAlign: "center",
  },
  textFallbackButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  textFallbackButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  inputOverlay: {
    position: "absolute",
    bottom: 50,
    left: 20,
    right: 20,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  inputLabel: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "center",
  },
  textInput: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    color: "#fff",
    fontSize: 16,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    minHeight: 80,
    textAlignVertical: "top",
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  submitButton: {
    backgroundColor: "rgba(0, 122, 255, 0.8)",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  errorContainer: {
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  errorSubtext: {
    color: "#ccc",
    fontSize: 14,
    textAlign: "center",
  },
  backButton: {
    position: "absolute",
    bottom: 40,
    left: 40,
    width: 70,
    height: 70,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  backButtonIcon: {
    width: 70,
    height: 70,
  },
});
