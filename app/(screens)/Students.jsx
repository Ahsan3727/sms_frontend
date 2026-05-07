import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AddStudentPopup from "../components/AddStudentPopup";
import EditStudentDetailsPopup from "../components/EditStudentDetailsPopup";
import StudentDetailsPopup from "../components/StudentDetailsPopup";
import { studentUtils } from "../utils/studentUtils";

const Students = () => {
  const router = useRouter();
  const { initialFilter } = useLocalSearchParams();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [students, setStudents] = useState([]);
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [showDetailsPopup, setShowDetailsPopup] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false); 
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (initialFilter) setFilter(initialFilter);
    loadStudents();
  }, [initialFilter]);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const studentsData = await studentUtils.getAllStudents();
      setStudents(studentsData || []);
    } catch (error) {
      console.error("Error loading students:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async (studentData) => {
    try {
      await studentUtils.addStudent(studentData);
      loadStudents();
      setShowAddPopup(false);
    } catch (error) {
      Alert.alert("Error", "Something went wrong");
    }
  };

  const handleDeleteStudent = async (studentId) => {
    try {
      setStudents(prevStudents => 
        prevStudents.filter(student => student.id !== studentId)
      );
      
      setShowDetailsPopup(false);
      
      await studentUtils.deleteStudent(studentId);
      
      loadStudents();
    } catch (error) {
      console.error("Delete error:", error);
      Alert.alert("Error", "Something went wrong");
      loadStudents();
    }
  };

  const handleEditStudent = (student) => {
    setShowDetailsPopup(false); 
    setSelectedStudent(student);
    setShowEditPopup(true); 
  };

  const handleUpdateStudent = async (updatedStudent) => {
    try {
      await studentUtils.updateStudent(updatedStudent.id, updatedStudent);
      
      setStudents(prevStudents => 
        prevStudents.map(student => 
          student.id === updatedStudent.id ? updatedStudent : student
        )
      );
      
      setSelectedStudent(updatedStudent);
      setShowEditPopup(false); 
    } catch (error) {
      console.error("Error updating student:", error);
      Alert.alert("Error", "Something went wrong");
    }
  };

  const handleStudentPress = (student) => {
    setSelectedStudent(student);
    setShowDetailsPopup(true);
  };

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.className.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || s.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <SafeAreaView className="flex-1 bg-[#0f0f0f] p-5">
      {/* Header */}
      <View className="flex-row items-center mb-6">
        <Pressable
          onPress={() => router.back()}
          className="bg-stone-900 p-2 rounded-full border border-stone-800 mr-4"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </Pressable>
        <Text className="text-white font-bold text-2xl">Students List</Text>
      </View>

      {/* Add Box */}
      <View className="bg-[#FFB800] rounded-3xl p-5 mb-6 flex-row justify-between items-center">
        <View className="flex-1 mr-4">
          <Text className="text-black font-bold text-xl">
            Wanna add a student?
          </Text>
        </View>
        <Pressable
          onPress={() => setShowAddPopup(true)}
          className="bg-black px-4 py-3 rounded-2xl"
        >
          <Text className="text-white font-bold text-sm">Add Now</Text>
        </Pressable>
      </View>

      {/* Search & Filter */}
      <View className="mb-6">
        <View className="flex-row items-center bg-stone-900 border border-stone-800 rounded-2xl px-4 py-1 mb-4">
          <Ionicons name="search" size={20} color="#78716c" />
          <TextInput
            placeholder="Search..."
            placeholderTextColor="#78716c"
            className="flex-1 h-12 text-white ml-2"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View className="flex-row gap-2">
          {["All", "Paid", "Unpaid"].map((item) => (
            <Pressable
              key={item}
              onPress={() => setFilter(item)}
              className={`px-6 py-2 rounded-full border ${filter === item ? "bg-[#FFB800] border-[#FFB800]" : "border-stone-800"}`}
            >
              <Text
                className={`font-semibold text-xs ${filter === item ? "text-black" : "text-stone-500"}`}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* FlatList */}
      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handleStudentPress(item)}
            className="flex-row items-center justify-between bg-stone-900/40 border border-stone-800/50 p-4 rounded-2xl mb-3"
          >
            <View className="flex-row items-center flex-1">
              <View className="w-12 h-12 rounded-xl bg-stone-800 items-center justify-center mr-4">
                <Text className="text-[#FFB800] font-bold text-base">
                  {item.name[0]}
                </Text>
              </View>
              <View>
                <Text className="text-white font-bold text-base">
                  {item.name}
                </Text>
                <Text className="text-stone-500 text-xs">{item.className}</Text>
              </View>
            </View>
            <View
              className={`px-3 py-1.5 rounded-lg ${item.status === "Paid" ? "bg-green-500/10" : "bg-red-500/10"}`}
            >
              <Text
                className={`text-[10px] font-bold ${item.status === "Paid" ? "text-green-500" : "text-red-500"}`}
              >
                {item.status}
              </Text>
            </View>
          </Pressable>
        )}
      />

      {/* Popups */}
      <AddStudentPopup
        visible={showAddPopup}
        onClose={() => setShowAddPopup(false)}
        onAddStudent={handleAddStudent}
      />

      <StudentDetailsPopup
        visible={showDetailsPopup}
        onClose={() => setShowDetailsPopup(false)}
        student={selectedStudent}
        onUpdateStudent={handleUpdateStudent}
        onDeleteStudent={handleDeleteStudent}
        onEditStudent={handleEditStudent}
      />

      {/* NEW EDIT POPUP */}
      <EditStudentDetailsPopup
        visible={showEditPopup}
        onClose={() => setShowEditPopup(false)}
        student={selectedStudent}
        onSave={handleUpdateStudent}
      />
    </SafeAreaView>
  );
};

export default Students;
