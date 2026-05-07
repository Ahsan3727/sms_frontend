import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EditStudentDetailsPopup = ({ visible, onClose, student, onSave }) => {
  const [name, setName] = useState("");
  const [className, setClassName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [adminFee, setAdminFee] = useState("");

  useEffect(() => {
    if (student) {
      setName(student.name || "");
      setClassName(student.className || "");
      setPhoneNumber(student.phoneNumber || "");
      setAdminFee((student.adminFee || 0).toString());
    }
  }, [student, visible]);

  const handleSave = () => {
    if (!name || !className || !adminFee) {
      alert("Please fill all essential fields");
      return;
    }

    const updatedStudent = {
      ...student,
      name,
      className,
      phoneNumber,
      adminFee: parseInt(adminFee),
    };

    onSave(updatedStudent);
    onClose();
  };

  if (!student) return null;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-black/80">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1 justify-center items-center p-5"
        >
          <View className="bg-[#1a1a1a] w-full rounded-[32px] p-6 border border-stone-800">
            {/* Header */}
            <View className="flex-row justify-between items-center mb-8">
              <View>
                <Text className="text-white font-bold text-xl">
                  Edit Profile
                </Text>
                <Text className="text-stone-500 text-xs">
                  Update student information
                </Text>
              </View>
              <Pressable
                onPress={onClose}
                className="bg-stone-900 p-2 rounded-full"
              >
                <Ionicons name="close" size={20} color="white" />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Name */}
              <View className="mb-5">
                <Text className="text-stone-400 text-xs font-bold mb-2 ml-1 uppercase">
                  Full Name
                </Text>
                <View className="bg-stone-900 border border-stone-800 rounded-2xl px-4 flex-row items-center">
                  <Ionicons name="person-outline" size={18} color="#FFB800" />
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Enter name"
                    placeholderTextColor="#57534e"
                    className="flex-1 h-14 text-white ml-3 font-medium"
                  />
                </View>
              </View>

              {/* Class */}
              <View className="mb-5">
                <Text className="text-stone-400 text-xs font-bold mb-2 ml-1 uppercase">
                  Class / Grade
                </Text>
                <View className="bg-stone-900 border border-stone-800 rounded-2xl px-4 flex-row items-center">
                  <Ionicons name="school-outline" size={18} color="#FFB800" />
                  <TextInput
                    value={className}
                    onChangeText={setClassName}
                    placeholder="e.g. Grade 10"
                    placeholderTextColor="#57534e"
                    className="flex-1 h-14 text-white ml-3 font-medium"
                  />
                </View>
              </View>

              {/* Phone */}
              <View className="mb-5">
                <Text className="text-stone-400 text-xs font-bold mb-2 ml-1 uppercase">
                  Phone Number
                </Text>
                <View className="bg-stone-900 border border-stone-800 rounded-2xl px-4 flex-row items-center">
                  <Ionicons name="call-outline" size={18} color="#FFB800" />
                  <TextInput
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    keyboardType="phone-pad"
                    placeholder="Contact number"
                    placeholderTextColor="#57534e"
                    className="flex-1 h-14 text-white ml-3 font-medium"
                  />
                </View>
              </View>

              {/* Fee */}
              <View className="mb-8">
                <Text className="text-stone-400 text-xs font-bold mb-2 ml-1 uppercase">
                  Monthly Fee (PKR)
                </Text>
                <View className="bg-stone-900 border border-stone-800 rounded-2xl px-4 flex-row items-center">
                  <Ionicons name="cash-outline" size={18} color="#FFB800" />
                  <TextInput
                    value={adminFee}
                    onChangeText={setAdminFee}
                    keyboardType="numeric"
                    placeholder="Amount"
                    placeholderTextColor="#57534e"
                    className="flex-1 h-14 text-white ml-3 font-medium"
                  />
                </View>
              </View>

              {/* Save Button */}
              <Pressable
                onPress={handleSave}
                style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}
                className="bg-[#FFB800] h-16 rounded-2xl items-center justify-center shadow-lg shadow-yellow-500/20"
              >
                <Text className="text-black font-bold text-lg">
                  Save Changes
                </Text>
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

export default EditStudentDetailsPopup;
