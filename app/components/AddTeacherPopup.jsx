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

const AddTeacherPopup = ({ visible, onClose, onAddTeacher }) => {
  const [formData, setFormData] = useState({
    name: "",
    degree: "",
    phone: "",
  });

  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [classInput, setClassInput] = useState("");
  const [subjectInput, setSubjectInput] = useState("");
  const [errors, setErrors] = useState({});

  const addClass = () => {
    if (!classInput.trim()) return;
    if (!classes.includes(classInput)) setClasses([...classes, classInput]);
    setClassInput("");
  };

  const addSubject = () => {
    if (!subjectInput.trim()) return;
    if (!subjects.includes(subjectInput))
      setSubjects([...subjects, subjectInput]);
    setSubjectInput("");
  };

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Name is required";
    if (!formData.degree.trim()) e.degree = "Qualification required";
    if (classes.length === 0) e.classes = "Add at least one class";
    if (subjects.length === 0) e.subjects = "Add at least one subject";
    if (!formData.phone.trim()) e.phone = "Phone required";
    else if (!/^\d{10,11}$/.test(formData.phone))
      e.phone = "Invalid phone number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const teacherData = {
      id: Date.now().toString(),
      ...formData,
      classes,
      subjects,
      createdAt: new Date().toISOString(),
    };
    onAddTeacher?.(teacherData);
    handleReset();
    onClose();
  };

  const handleReset = () => {
    setFormData({ name: "", degree: "", phone: "" });
    setClasses([]);
    setSubjects([]);
    setErrors({});
  };

  const InputField = ({
    label,
    icon,
    value,
    onChange,
    placeholder,
    keyboard = "default",
    error,
  }) => (
    <View className="mb-4">
      <Text className="text-stone-500 text-xs font-bold mb-2 ml-1 uppercase tracking-widest">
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
      <SafeAreaView className="flex-1 bg-black/80 justify-center">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1 justify-end"
        >
          <View className="bg-[#121212] rounded-t-[40px] border-t border-stone-800 p-8 h-[90%] shadow-2xl">
            {/* HEADER */}
            <View className="flex-row justify-between items-center mb-8">
              <View>
                <Text className="text-white font-bold text-2xl">
                  New Teacher
                </Text>
                <Text className="text-stone-500 text-sm">
                  Fill in the professional details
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
              <InputField
                label="Full Name"
                icon="person-outline"
                value={formData.name}
                onChange={(v) => setFormData({ ...formData, name: v })}
                placeholder="e.g. John Doe"
                error={errors.name}
              />

              <InputField
                label="Highest Degree"
                icon="school-outline"
                value={formData.degree}
                onChange={(v) => setFormData({ ...formData, degree: v })}
                placeholder="e.g. M.Phil Mathematics"
                error={errors.degree}
              />

              <InputField
                label="Contact Number"
                icon="call-outline"
                value={formData.phone}
                onChange={(v) => setFormData({ ...formData, phone: v })}
                placeholder="03xxxxxxxxx"
                keyboard="phone-pad"
                error={errors.phone}
              />

              {/* CLASSES SECTION */}
              <View className="mb-6">
                <Text className="text-stone-500 text-xs font-bold mb-2 ml-1 uppercase tracking-widest">
                  Assign Classes
                </Text>
                <View className="flex-row gap-2 mb-3">
                  <View className="flex-1 bg-stone-900/50 border border-stone-800 rounded-2xl px-4 flex-row items-center">
                    <TextInput
                      value={classInput}
                      onChangeText={setClassInput}
                      placeholder="Grade 10..."
                      placeholderTextColor="#57534e"
                      className="flex-1 h-12 text-white font-medium"
                    />
                  </View>
                  <Pressable
                    onPress={addClass}
                    className="bg-[#FFB800] px-6 rounded-2xl justify-center shadow-lg shadow-yellow-500/20"
                  >
                    <Ionicons name="add" size={24} color="black" />
                  </Pressable>
                </View>
                <View className="flex-row flex-wrap gap-2">
                  {classes.map((c) => (
                    <View
                      key={c}
                      className="bg-stone-800/50 border border-stone-700 px-4 py-2 rounded-xl flex-row items-center"
                    >
                      <Text className="text-[#FFB800] mr-2 font-medium">
                        {c}
                      </Text>
                      <Pressable
                        onPress={() =>
                          setClasses(classes.filter((item) => item !== c))
                        }
                      >
                        <Ionicons
                          name="close-circle"
                          size={16}
                          color="#78716c"
                        />
                      </Pressable>
                    </View>
                  ))}
                </View>
                {errors.classes && (
                  <Text className="text-red-500 text-[10px] mt-1 ml-2">
                    {errors.classes}
                  </Text>
                )}
              </View>

              {/* SUBJECTS SECTION */}
              <View className="mb-6">
                <Text className="text-stone-500 text-xs font-bold mb-2 ml-1 uppercase tracking-widest">
                  Expertise Subjects
                </Text>
                <View className="flex-row gap-2 mb-3">
                  <View className="flex-1 bg-stone-900/50 border border-stone-800 rounded-2xl px-4 flex-row items-center">
                    <TextInput
                      value={subjectInput}
                      onChangeText={setSubjectInput}
                      placeholder="Physics..."
                      placeholderTextColor="#57534e"
                      className="flex-1 h-12 text-white font-medium"
                    />
                  </View>
                  <Pressable
                    onPress={addSubject}
                    className="bg-green-500 px-6 rounded-2xl justify-center shadow-lg shadow-green-500/20"
                  >
                    <Ionicons name="add" size={24} color="white" />
                  </Pressable>
                </View>
                <View className="flex-row flex-wrap gap-2">
                  {subjects.map((s) => (
                    <View
                      key={s}
                      className="bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-xl flex-row items-center"
                    >
                      <Text className="text-green-500 mr-2 font-medium">
                        {s}
                      </Text>
                      <Pressable
                        onPress={() =>
                          setSubjects(subjects.filter((item) => item !== s))
                        }
                      >
                        <Ionicons
                          name="close-circle"
                          size={16}
                          color="#22c55e"
                        />
                      </Pressable>
                    </View>
                  ))}
                </View>
                {errors.subjects && (
                  <Text className="text-red-500 text-[10px] mt-1 ml-2">
                    {errors.subjects}
                  </Text>
                )}
              </View>
            </ScrollView>

            {/* SUBMIT BUTTON */}
            <View className="pt-4">
              <Pressable
                onPress={handleSubmit}
                style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}
                className="bg-[#FFB800] h-16 rounded-2xl items-center justify-center shadow-xl shadow-yellow-600/40"
              >
                <Text className="font-extrabold text-black text-lg uppercase tracking-widest">
                  Register Teacher
                </Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

export default AddTeacherPopup;
