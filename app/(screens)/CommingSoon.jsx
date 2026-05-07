import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ComingSoon = () => {
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -10,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#0c0a09",
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
        }}
      >
        {/* Icon */}
        <Animated.View
          style={{
            transform: [{ translateY: floatAnim }],
            marginBottom: 32,
          }}
        >
          <View
            style={{
              width: 130,
              height: 130,
              borderRadius: 999,
              backgroundColor: "rgba(255,184,0,0.08)",
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "rgba(255,184,0,0.20)",
            }}
          >
            <View
              style={{
                width: 90,
                height: 90,
                borderRadius: 999,
                backgroundColor: "#FFB800",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Ionicons name="rocket" size={46} color="#000" />
            </View>
          </View>
        </Animated.View>

        {/* Title */}
        <Text
          style={{
            color: "white",
            fontSize: 38,
            fontWeight: "900",
            textAlign: "center",
            letterSpacing: -1,
            marginBottom: 14,
          }}
        >
          Coming Soon
        </Text>

        {/* Subtitle */}
        <Text
          style={{
            color: "#a8a29e",
            fontSize: 16,
            textAlign: "center",
            lineHeight: 26,
            maxWidth: 320,
            marginBottom: 40,
          }}
        >
          We're building something powerful and exciting for you. Stay tuned for
          upcoming updates and new features.
        </Text>

        {/* Status Card */}
        <View
          style={{
            width: "100%",
            maxWidth: 330,
            backgroundColor: "#1c1917",
            borderRadius: 28,
            padding: 24,
            borderWidth: 1,
            borderColor: "#292524",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 18,
            }}
          >
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: "#22c55e",
                marginRight: 10,
              }}
            />

            <Text
              style={{
                color: "#22c55e",
                fontSize: 13,
                fontWeight: "700",
              }}
            >
              Development Active
            </Text>
          </View>

          {/* Progress */}
          <View
            style={{
              marginBottom: 12,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              <Text
                style={{
                  color: "#78716c",
                  fontSize: 12,
                  fontWeight: "600",
                }}
              >
                Progress
              </Text>

              <Text
                style={{
                  color: "#FFB800",
                  fontSize: 12,
                  fontWeight: "700",
                }}
              >
                75%
              </Text>
            </View>

            <View
              style={{
                width: "100%",
                height: 10,
                backgroundColor: "#292524",
                borderRadius: 999,
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  width: "75%",
                  height: "100%",
                  backgroundColor: "#FFB800",
                  borderRadius: 999,
                }}
              />
            </View>
          </View>

          <Text
            style={{
              color: "#57534e",
              fontSize: 12,
              lineHeight: 20,
            }}
          >
            New modules, better experience, and premium features are on the way.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ComingSoon;
