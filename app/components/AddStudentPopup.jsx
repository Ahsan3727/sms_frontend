import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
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

const AddStudentPopup = ({ visible, onClose, onAddStudent }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    className: "",
    phoneNumber: "",
    adminFee: "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "Required";
    if (!formData.lastName.trim()) newErrors.lastName = "Required";
    if (!formData.className.trim()) newErrors.className = "Class is required";
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone required";
    } else if (!/^\d{10,11}$/.test(formData.phoneNumber.replace(/\s/g, ""))) {
      newErrors.phoneNumber = "Invalid phone";
    }
    if (!formData.adminFee.trim()) {
      newErrors.adminFee = "Fee required";
    } else if (isNaN(formData.adminFee) || parseFloat(formData.adminFee) <= 0) {
      newErrors.adminFee = "Invalid amount";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      const studentData = {
        id: Date.now().toString(),
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        name: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
        className: formData.className.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        adminFee: parseFloat(formData.adminFee),
        status: "Unpaid",
        paidMonths: [],
        createdAt: new Date().toISOString(),
      };

      onAddStudent(studentData);
      handleReset();
      onClose();
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      className: "",
      phoneNumber: "",
      adminFee: "",
    });
    setErrors({});
  };

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const InputField = ({
    label,
    icon,
    value,
    onChange,
    placeholder,
    keyboard = "default",
    error,
    halfWidth = false,
  }) => (
    <View className={`${halfWidth ? "flex-1" : "mb-5"}`}>
      <Text className="text-stone-500 text-[10px] font-bold mb-2 ml-1 uppercase tracking-widest">
        {label}
      </Text>
      <View
        className={`flex-row items-center bg-stone-900/50 border ${error ? "border-red-500/50" : "border-stone-800"} rounded-2xl px-4`}
      >
        <Ionicons name={icon} size={18} color={error ? "#ef4444" : "#FFB800"} />
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor="#57534e"
          keyboardType={keyboard}
          className="flex-1 h-14 text-white ml-3 font-medium"
        />
      </View>
      {error && (
        <Text className="text-red-500 text-[10px] mt-1 ml-2">{error}</Text>
      )}
    </View>
  );

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-black/80 justify-end">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1 justify-end"
        >
          <View className="bg-[#121212] rounded-t-[40px] border-t border-stone-800 p-8 h-[90%]">
            {/* HEADER */}
            <View className="flex-row justify-between items-center mb-8">
              <View>
                <Text className="text-white font-bold text-2xl">
                  Enroll Student
                </Text>
                <Text className="text-stone-500 text-sm">
                  Add a new student to the system
                </Text>
              </View>
              <Pressable
                onPress={onClose}
                className="bg-stone-900 p-2 rounded-full border border-stone-800"
              >
                <Ionicons name="close" size={24} color="white" />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
              {/* NAME SECTION */}
              <View className="flex-row gap-4 mb-5">
                <InputField
                  label="First Name"
                  icon="person-outline"
                  halfWidth
                  value={formData.firstName}
                  onChange={(v) => updateFormData("firstName", v)}
                  placeholder="John"
                  error={errors.firstName}
                />
                <InputField
                  label="Last Name"
                  icon="person-outline"
                  halfWidth
                  value={formData.lastName}
                  onChange={(v) => updateFormData("lastName", v)}
                  placeholder="Doe"
                  error={errors.lastName}
                />
              </View>

              <InputField
                label="Assign Class"
                icon="layers-outline"
                value={formData.className}
                onChange={(v) => updateFormData("className", v)}
                placeholder="e.g. Grade 10-A"
                error={errors.className}
              />

              <InputField
                label="Guardian Phone"
                icon="call-outline"
                value={formData.phoneNumber}
                onChange={(v) => updateFormData("phoneNumber", v)}
                placeholder="03xxxxxxxxx"
                keyboard="phone-pad"
                error={errors.phoneNumber}
              />

              <InputField
                label="Monthly Tuition Fee"
                icon="cash-outline"
                value={formData.adminFee}
                onChange={(v) => updateFormData("adminFee", v)}
                placeholder="5000"
                keyboard="numeric"
                error={errors.adminFee}
              />

              {/* FOOTER INFO */}
              <View className="bg-blue-500/10 p-4 rounded-2xl flex-row items-center mb-6">
                <Ionicons
                  name="information-circle-outline"
                  size={20}
                  color="#3b82f6"
                />
                <Text className="text-blue-500 text-xs ml-3 flex-1">
                  New students are set to "Unpaid" status by default for the
                  current month.
                </Text>
              </View>
            </ScrollView>

            {/* BUTTONS */}
            <View className="pt-4 gap-3">
              <Pressable
                onPress={handleSubmit}
                className="bg-[#FFB800] h-16 rounded-2xl items-center justify-center shadow-xl shadow-yellow-600/40"
              >
                <Text className="font-extrabold text-black text-lg uppercase tracking-widest">
                  Confirm Enrollment
                </Text>
              </Pressable>

              <Pressable
                onPress={handleReset}
                className="h-12 items-center justify-center"
              >
                <Text className="text-stone-500 font-bold uppercase tracking-widest text-xs">
                  Clear All Fields
                </Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

export default AddStudentPopup;
