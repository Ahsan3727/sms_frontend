import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";

const Navigation = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleSelect = (type) => {
    setShowPopup(false);

    if (type === "student") {
      router.push("/Students");
    }

    if (type === "teacher") {
      router.push("/Teachers");
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <View className="absolute bottom-14 left-4 right-4 items-center">
        {/* Floating Add Button */}
        <Pressable
          onPress={() => setShowPopup(true)}
          className="absolute -top-8 z-20 w-[72px] h-[72px] rounded-full bg-yellow-500 items-center justify-center border-[6px] border-[#0f0f0f]"
          style={({ pressed }) => ({
            transform: [{ scale: pressed ? 0.92 : 1 }],
          })}
        >
          <Ionicons name="add" size={38} color="black" />
        </Pressable>

        {/* Navbar */}
        <View className="w-full bg-stone-900 border border-stone-800 rounded-[32px] flex-row items-center justify-between px-6 pt-5 pb-4">
          {/* LEFT */}
          <View className="flex-row items-center w-[40%] justify-between">
            <Pressable
              onPress={() => router.push("/Students")}
              className="items-center"
            >
              {({ pressed }) => (
                <>
                  <Ionicons
                    name="people-outline"
                    size={22}
                    color={pressed ? "#FFB800" : "#a8a29e"}
                  />
                  <Text className="text-stone-400 text-[10px] mt-1 font-semibold">
                    Students
                  </Text>
                </>
              )}
            </Pressable>

            <Pressable
              onPress={() => router.push("/Teachers")}
              className="items-center"
            >
              {({ pressed }) => (
                <>
                  <Ionicons
                    name="person-outline"
                    size={22}
                    color={pressed ? "#FFB800" : "#a8a29e"}
                  />
                  <Text className="text-stone-400 text-[10px] mt-1 font-semibold">
                    Teachers
                  </Text>
                </>
              )}
            </Pressable>
          </View>

          <View className="w-[20%]" />

          {/* RIGHT */}
          <View className="flex-row items-center w-[35%] justify-between">
            <Pressable
              onPress={() => router.push("/Students?filter=Paid")}
              className="items-center"
            >
              {({ pressed }) => (
                <>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={22}
                    color={pressed ? "#22c55e" : "#a8a29e"}
                  />
                  <Text className="text-stone-400 text-[10px] mt-1 font-semibold">
                    Paid
                  </Text>
                </>
              )}
            </Pressable>

            <Pressable
              onPress={() => router.push("/Students?filter=Unpaid")}
              className="items-center"
            >
              {({ pressed }) => (
                <>
                  <Ionicons
                    name="alert-circle-outline"
                    size={22}
                    color={pressed ? "#ef4444" : "#a8a29e"}
                  />
                  <Text className="text-stone-400 text-[10px] mt-1 font-semibold">
                    Unpaid
                  </Text>
                </>
              )}
            </Pressable>
          </View>
        </View>
      </View>

      {/* POPUP */}
      <Modal transparent visible={showPopup} animationType="fade">
        <View className="flex-1 bg-black/70 items-center justify-center px-6">
          <View className="w-full bg-stone-900 border border-stone-800 rounded-3xl p-6">
            <Text className="text-white text-xl font-bold text-center mb-2">
              What do you want to add?
            </Text>

            <Text className="text-stone-400 text-sm text-center mb-6">
              Choose one option to continue
            </Text>

            {/* Buttons */}
            <Pressable
              onPress={() => handleSelect("student")}
              className="bg-yellow-500 py-4 rounded-2xl mb-3"
            >
              <Text className="text-black font-bold text-center text-base">
                Add Student
              </Text>
            </Pressable>

            <Pressable
              onPress={() => handleSelect("teacher")}
              className="bg-stone-800 py-4 rounded-2xl border border-stone-700"
            >
              <Text className="text-white font-bold text-center text-base">
                Add Teacher
              </Text>
            </Pressable>

            {/* Close */}
            <Pressable onPress={() => setShowPopup(false)} className="mt-4">
              <Text className="text-stone-500 text-center">Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default Navigation;
