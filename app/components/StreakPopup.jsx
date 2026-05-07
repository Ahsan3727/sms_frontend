import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const StreakPopup = ({ visible, onClose, currentStreak, onStreakUpdate }) => {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (visible) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [visible]);

  const handleContinue = () => {
    onStreakUpdate();
    onClose();
  };

  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 justify-center items-center bg-black/60">
        <View className="bg-[#1a1a1a] rounded-[32px] p-8 mx-6 max-w-sm w-full border border-stone-800">
          {/* Header Icon */}
          <View className="items-center mb-6">
            <View className="w-20 h-20 rounded-full bg-[#FFB800]/20 items-center justify-center">
              <Ionicons name="flame" size={40} color="#FFB800" />
            </View>
          </View>

          {/* Title */}
          <Text className="text-white font-bold text-2xl text-center mb-2">
            🔥 Streak Maintained!
          </Text>

          {/* Streak Info */}
          <Text className="text-stone-400 text-center mb-6">
            You've kept your teaching streak alive for{" "}
            <Text className="text-[#FFB800] font-bold">{currentStreak}</Text>{" "}
            days!
          </Text>

          {/* Confetti Effect */}
          {showConfetti && (
            <View className="absolute inset-0 pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <View
                  key={i}
                  className={`absolute w-2 h-2 bg-[#FFB800] rounded-full`}
                  style={{
                    top: `${20 + i * 10}%`,
                    left: `${10 + i * 10}%`,
                    transform: `rotate(${i * 45}deg) translateY(-20px)`,
                    opacity: showConfetti ? 1 : 0,
                  }}
                />
              ))}
            </View>
          )}

          {/* Message */}
          <View className="bg-stone-900/50 rounded-2xl p-4 mb-6 border border-stone-800">
            <Text className="text-stone-300 text-sm text-center leading-5">
              Keep up the great work! Daily engagement helps you track your
              teaching progress effectively.
            </Text>
          </View>

          {/* Action Buttons */}
          <View className="gap-3">
            <Pressable
              onPress={handleContinue}
              className="bg-[#FFB800] rounded-2xl p-4 items-center"
            >
              <Text className="text-black font-bold text-base">
                Continue Teaching
              </Text>
            </Pressable>

            <Pressable
              onPress={onClose}
              className="bg-transparent border border-stone-700 rounded-2xl p-4 items-center"
            >
              <Text className="text-stone-400 font-medium text-sm">
                Maybe Later
              </Text>
            </Pressable>
          </View>

          {/* Skip Warning */}
          <Text className="text-stone-600 text-xs text-center mt-4">
            Skip for more than 24 hours and your streak will reset to 1
          </Text>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

export default StreakPopup;
