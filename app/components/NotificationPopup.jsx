import { Ionicons } from "@expo/vector-icons";
import { Dimensions, Modal, Pressable, Text, View } from "react-native";

const { width } = Dimensions.get("window");

const NotificationPopup = ({ visible, onClose, isStreakDone, streakCount }) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-black/60 px-6">
        {/* Modal Container */}
        <View className="w-full bg-stone-900 border border-stone-800 rounded-[32px] p-6 items-center shadow-2xl">
          {/* Close Button */}
          <Pressable
            onPress={onClose}
            className="absolute right-5 top-5 p-1 bg-stone-800 rounded-full"
          >
            <Ionicons name="close" size={20} color="#a8a29e" />
          </Pressable>

          {/* Icon Section */}
          <View
            className={`w-20 h-20 rounded-full items-center justify-center mb-6 ${isStreakDone ? "bg-green-500/10" : "bg-orange-500/10"}`}
          >
            <Ionicons
              name={isStreakDone ? "checkmark-circle" : "flame"}
              size={48}
              color={isStreakDone ? "#22c55e" : "#FFB800"}
            />
          </View>

          {/* Title & Description */}
          <Text className="text-white text-2xl font-bold text-center mb-2">
            {isStreakDone ? "All Caught Up!" : "Streak at Risk!"}
          </Text>

          <Text className="text-stone-400 text-center text-base leading-6 mb-8 px-2">
            {isStreakDone
              ? `Great job! You've maintained your ${streakCount} day teaching streak for today.`
              : `You haven't recorded any sessions today. Don't lose your ${streakCount} day streak!`}
          </Text>

          {!isStreakDone && (
            <View className="w-full bg-stone-800/50 rounded-2xl p-4 flex-row items-center mb-8 border border-stone-700/50">
              <View className="bg-[#FFB800] w-10 h-10 rounded-xl items-center justify-center">
                <Ionicons name="flash" size={24} color="black" />
              </View>
              <View className="ml-4">
                <Text className="text-white font-bold text-lg">
                  {streakCount} Days
                </Text>
                <Text className="text-stone-500 text-xs uppercase tracking-tighter">
                  Current Momentum
                </Text>
              </View>
            </View>
          )}

          {/* Action Button */}
          <Pressable
            onPress={onClose}
            style={({ pressed }) => ({
              backgroundColor: isStreakDone ? "#292524" : "#FFB800",
              opacity: pressed ? 0.9 : 1,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            })}
            className="w-full py-4 rounded-2xl items-center"
          >
            <Text
              className={`font-bold text-lg ${isStreakDone ? "text-white" : "text-black"}`}
            >
              {isStreakDone ? "Awesome" : "Complete Task Now"}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default NotificationPopup;
