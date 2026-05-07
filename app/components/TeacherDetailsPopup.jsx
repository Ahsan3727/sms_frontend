import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
    Alert,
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

const TeacherDetailsPopup = ({
  visible,
  onClose,
  teacher,
  onUpdateTeacher,
  onDeleteTeacher,
}) => {
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ name: "", degree: "", phone: "" });
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [classInput, setClassInput] = useState("");
  const [subjectInput, setSubjectInput] = useState("");

  useEffect(() => {
    if (teacher) {
      setForm({
        name: teacher.name || "",
        degree: teacher.degree || "",
        phone: teacher.phone || "",
      });
      setClasses(teacher.classes || []);
      setSubjects(teacher.subjects || []);
      setEditMode(false);
    }
  }, [teacher, visible]);

  const handleUpdate = () => {
    if (!form.name.trim()) return Alert.alert("Error", "Name cannot be empty");

    const updated = {
      ...teacher,
      ...form,
      classes,
      subjects,
    };
    onUpdateTeacher?.(updated);
    setEditMode(false);
  };

  const addClass = () => {
    if (classInput.trim() && !classes.includes(classInput.trim())) {
      setClasses([...classes, classInput.trim()]);
      setClassInput("");
    }
  };

  const addSubject = () => {
    if (subjectInput.trim() && !subjects.includes(subjectInput.trim())) {
      setSubjects([...subjects, subjectInput.trim()]);
      setSubjectInput("");
    }
  };

  const confirmDelete = () => {
    Alert.alert(
      "Remove Teacher",
      "Are you sure? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            onDeleteTeacher?.(teacher.id);
            onClose();
          },
        },
      ],
    );
  };

  if (!teacher) return null;

  const InfoRow = ({ label, value, icon }) => (
    <View className="flex-row items-center bg-stone-900/30 p-4 rounded-2xl mb-3 border border-stone-800/50">
      <View className="w-10 h-10 bg-[#FFB800]/10 rounded-full items-center justify-center mr-4">
        <Ionicons name={icon} size={20} color="#FFB800" />
      </View>
      <View>
        <Text className="text-stone-500 text-[10px] uppercase font-bold tracking-widest">
          {label}
        </Text>
        <Text className="text-white text-base font-medium">{value}</Text>
      </View>
    </View>
  );

  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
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
                  {editMode ? "Edit Profile" : "Teacher Profile"}
                </Text>
                <Text className="text-stone-500 text-sm">
                  {editMode
                    ? "Update teacher information"
                    : "Detailed overview"}
                </Text>
              </View>
              <View className="flex-row gap-2">
                {!editMode && (
                  <Pressable
                    onPress={() => setEditMode(true)}
                    className="bg-stone-900 p-2 rounded-full border border-stone-800"
                  >
                    <Ionicons name="create-outline" size={22} color="#FFB800" />
                  </Pressable>
                )}
                <Pressable
                  onPress={onClose}
                  className="bg-stone-900 p-2 rounded-full border border-stone-800"
                >
                  <Ionicons name="close" size={22} color="white" />
                </Pressable>
              </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {editMode ? (

                <View>
                  <Text className="text-stone-500 text-xs font-bold mb-2 uppercase tracking-widest ml-1">
                    Full Name
                  </Text>
                  <TextInput
                    value={form.name}
                    onChangeText={(v) => setForm({ ...form, name: v })}
                    className="bg-stone-900 text-white p-4 rounded-2xl border border-stone-800 mb-4 font-medium"
                  />

                  <Text className="text-stone-500 text-xs font-bold mb-2 uppercase tracking-widest ml-1">
                    Degree
                  </Text>
                  <TextInput
                    value={form.degree}
                    onChangeText={(v) => setForm({ ...form, degree: v })}
                    className="bg-stone-900 text-white p-4 rounded-2xl border border-stone-800 mb-4 font-medium"
                  />

                  <Text className="text-stone-500 text-xs font-bold mb-2 uppercase tracking-widest ml-1">
                    Phone
                  </Text>
                  <TextInput
                    value={form.phone}
                    onChangeText={(v) => setForm({ ...form, phone: v })}
                    keyboardType="phone-pad"
                    className="bg-stone-900 text-white p-4 rounded-2xl border border-stone-800 mb-6 font-medium"
                  />

                  {/* Edit Classes */}
                  <Text className="text-stone-500 text-xs font-bold mb-2 uppercase tracking-widest ml-1">
                    Classes
                  </Text>
                  <View className="flex-row gap-2 mb-3">
                    <TextInput
                      value={classInput}
                      onChangeText={setClassInput}
                      placeholder="Add class..."
                      placeholderTextColor="#57534e"
                      className="flex-1 bg-stone-900 text-white px-4 rounded-xl border border-stone-800"
                    />
                    <Pressable
                      onPress={addClass}
                      className="bg-[#FFB800] p-3 rounded-xl"
                    >
                      <Ionicons name="add" size={24} color="black" />
                    </Pressable>
                  </View>
                </View>
              ) : (

                <View>
                  <InfoRow
                    label="Name"
                    value={form.name}
                    icon="person-outline"
                  />
                  <InfoRow
                    label="Qualification"
                    value={form.degree}
                    icon="school-outline"
                  />
                  <InfoRow
                    label="Phone"
                    value={form.phone}
                    icon="call-outline"
                  />
                </View>
              )}

              {!editMode && (
                <Text className="text-stone-500 text-xs font-bold mb-3 uppercase tracking-widest ml-1 mt-2">
                  Assigned Classes
                </Text>
              )}
              <View className="flex-row flex-wrap gap-2 mb-6">
                {classes.map((c) => (
                  <View
                    key={c}
                    className="bg-stone-800 border border-stone-700 px-4 py-2 rounded-xl flex-row items-center"
                  >
                    <Text className="text-[#FFB800] font-medium mr-2">{c}</Text>
                    {editMode && (
                      <Pressable
                        onPress={() =>
                          setClasses(classes.filter((i) => i !== c))
                        }
                      >
                        <Ionicons
                          name="close-circle"
                          size={16}
                          color="#78716c"
                        />
                      </Pressable>
                    )}
                  </View>
                ))}
              </View>

              {/* SUBJECTS SECTION */}
              <Text className="text-stone-500 text-xs font-bold mb-3 uppercase tracking-widest ml-1">
                Expertise Subjects
              </Text>
              {editMode && (
                <View className="flex-row gap-2 mb-3">
                  <TextInput
                    value={subjectInput}
                    onChangeText={setSubjectInput}
                    placeholder="Add subject..."
                    placeholderTextColor="#57534e"
                    className="flex-1 bg-stone-900 text-white px-4 rounded-xl border border-stone-800"
                  />
                  <Pressable
                    onPress={addSubject}
                    className="bg-green-500 p-3 rounded-xl"
                  >
                    <Ionicons name="add" size={24} color="white" />
                  </Pressable>
                </View>
              )}
              <View className="flex-row flex-wrap gap-2 mb-8">
                {subjects.map((s) => (
                  <View
                    key={s}
                    className="bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-xl flex-row items-center"
                  >
                    <Text className="text-green-500 font-medium mr-2">{s}</Text>
                    {editMode && (
                      <Pressable
                        onPress={() =>
                          setSubjects(subjects.filter((i) => i !== s))
                        }
                      >
                        <Ionicons
                          name="close-circle"
                          size={16}
                          color="#22c55e"
                        />
                      </Pressable>
                    )}
                  </View>
                ))}
              </View>
            </ScrollView>

            {/* BOTTOM ACTIONS */}
            <View className="pt-4 gap-3">
              {editMode ? (
                <View className="flex-row gap-3">
                  <Pressable
                    onPress={() => setEditMode(false)}
                    className="flex-1 bg-stone-900 h-14 rounded-2xl items-center justify-center border border-stone-800"
                  >
                    <Text className="text-white font-bold">Cancel</Text>
                  </Pressable>
                  <Pressable
                    onPress={handleUpdate}
                    className="flex-[2] bg-[#FFB800] h-14 rounded-2xl items-center justify-center"
                  >
                    <Text className="text-black font-extrabold uppercase tracking-widest">
                      Update Now
                    </Text>
                  </Pressable>
                </View>
              ) : (
                <Pressable
                  onPress={confirmDelete}
                  className="bg-red-500/10 h-14 rounded-2xl items-center justify-center border border-red-500/20"
                >
                  <View className="flex-row items-center">
                    <Ionicons name="trash-outline" size={20} color="#ef4444" />
                    <Text className="text-red-500 font-bold ml-2">
                      Remove From System
                    </Text>
                  </View>
                </Pressable>
              )}
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

export default TeacherDetailsPopup;
