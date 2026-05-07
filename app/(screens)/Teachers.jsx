import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AddTeacherPopup from "../components/AddTeacherPopup";
import TeacherDetailsPopup from "../components/TeacherDetailsPopup";
import { teacherUtils } from "../utils/teacherUtils";

const Teachers = () => {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [teachers, setTeachers] = useState([]);
  const [addPopup, setAddPopup] = useState(false);
  const [detailsPopup, setDetailsPopup] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    try {
      setLoading(true);
      const teachersData = await teacherUtils.getAllTeachers();
      setTeachers(teachersData || []);
    } catch (error) {
      console.error("Error loading teachers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTeacher = async (teacherData) => {
    try {
      await teacherUtils.addTeacher(teacherData);
      loadTeachers();
      setAddPopup(false);
    } catch (error) {
      Alert.alert("Error", "Something went wrong");
    }
  };

  const handleDeleteTeacher = async (teacherId) => {
    try {
      await teacherUtils.deleteTeacher(teacherId);
      loadTeachers();
      setDetailsPopup(false);
    } catch (error) {
      Alert.alert("Error", "Something went wrong");
    }
  };

  const handleUpdateTeacher = async (updatedTeacher) => {
    try {
      await teacherUtils.updateTeacher(updatedTeacher.id, updatedTeacher);
      loadTeachers();
      setSelectedTeacher(updatedTeacher);
    } catch (error) {
      console.error("Error updating teacher:", error);
      Alert.alert("Error", "Something went wrong");
    }
  };

  const openAdd = () => {
    setSelectedTeacher(null);
    setAddPopup(true);
  };

  const openDetails = (teacher) => {
    setSelectedTeacher(teacher);
    setDetailsPopup(true);
  };

  const getInitials = (name) => {
    const parts = name.split(" ");
    return (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
  };

  const filteredTeachers = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      (t.subjects || []).join(" ").toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView className="flex-1 bg-[#0f0f0f] p-5">
      {/* HEADER */}
      <View className="flex-row items-center mb-6">
        <Pressable onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={24} color="white" />
        </Pressable>

        <Text className="text-white font-bold text-2xl">Faculty Directory</Text>
      </View>

      {/* ADD BUTTON */}
      <View className="bg-[#FFB800] rounded-3xl p-6 mb-6 flex-row justify-between items-center">
        <View>
          <Text className="text-black font-bold text-xl">Add Teacher</Text>
          <Text className="text-black/70 text-xs">Manage faculty</Text>
        </View>

        <Pressable onPress={openAdd} className="bg-black px-5 py-3 rounded-2xl">
          <Text className="text-white font-bold text-sm">Add</Text>
        </Pressable>
      </View>

      {/* SEARCH */}
      <View className="mb-6 flex-row items-center bg-stone-900 border border-stone-800 rounded-2xl px-4">
        <Ionicons name="search-outline" size={20} color="#78716c" />
        <TextInput
          placeholder="Search..."
          placeholderTextColor="#78716c"
          className="flex-1 h-12 text-white ml-2"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* LIST */}
      <FlatList
        data={filteredTeachers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => openDetails(item)} // 👈 DETAILS OPEN
            className="flex-row items-center justify-between bg-stone-900/40 border border-stone-800 p-4 rounded-2xl mb-3"
          >
            <View className="flex-row items-center flex-1">
              <View className="w-12 h-12 rounded-xl bg-stone-800 items-center justify-center mr-4">
                <Text className="text-[#FFB800] font-bold">
                  {getInitials(item.name)}
                </Text>
              </View>

              <View>
                <Text className="text-white font-bold">{item.name}</Text>
                <Text className="text-[#FFB800] text-xs">
                  {(item.subjects || []).join(", ")}
                </Text>
              </View>
            </View>

            <Text className="text-stone-400 text-xs">{item.timing || "—"}</Text>
          </Pressable>
        )}
      />

      {/* ADD POPUP */}
      <AddTeacherPopup
        visible={addPopup}
        onClose={() => setAddPopup(false)}
        onAddTeacher={handleAddTeacher}
      />

      {/* DETAILS + EDIT + DELETE POPUP */}
      <TeacherDetailsPopup
        visible={detailsPopup}
        teacher={selectedTeacher}
        onClose={() => setDetailsPopup(false)}
        onUpdateTeacher={handleUpdateTeacher}
        onDeleteTeacher={handleDeleteTeacher}
      />
    </SafeAreaView>
  );
};

export default Teachers;
