import { Ionicons } from "@expo/vector-icons";
import { Alert, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { studentUtils } from "../utils/studentUtils";

const StudentDetailsPopup = ({
  visible,
  onClose,
  student,
  onUpdateStudent,
  onDeleteStudent,
  onEditStudent,
}) => {
  if (!student) return null;

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const currentYear = new Date().getFullYear();
  const currentMonthIndex = new Date().getMonth(); 

  const totalPaid = (student.paidMonths?.length || 0) * (student.adminFee || 0);

  const toggleMonthPayment = async (monthIndex) => {
    try {
      const monthKey = `${currentYear}-${monthIndex + 1}`;
      
      // Call API to toggle month payment
      const updatedStudent = await studentUtils.toggleMonthPayment(
        student.id, 
        monthKey, 
        student.adminFee
      );
      
      // Update the student in parent component
      if (updatedStudent && updatedStudent.id) {
        onUpdateStudent(updatedStudent);
      } else {
        Alert.alert("Error", "Failed to update payment status - invalid response");
      }
    } catch (error) {
      console.error("Error toggling month payment:", error);
      Alert.alert("Error", "Failed to update payment status");
    }
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-black/80 justify-end">
        <View className="bg-[#121212] rounded-t-[40px] p-6 h-[90%] border-t border-stone-800">
          {/* Header Hooks */}
          <View className="flex-row justify-between items-center mb-6">
            <Pressable
              onPress={onClose}
              className="p-2 bg-stone-900 rounded-full"
            >
              <Ionicons name="close" size={22} color="#a8a29e" />
            </Pressable>
            <Text className="text-white font-bold text-lg">
              Student Profile
            </Text>
            <Pressable
              onPress={() => onEditStudent(student)}
              className="p-2 bg-[#FFB800]/20 rounded-full"
            >
              <Ionicons name="pencil" size={20} color="#FFB800" />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Info & Stats */}
            <View className="bg-stone-900/50 border border-stone-800 rounded-[32px] p-5 mb-6">
              <View className="flex-row items-center mb-5">
                <View className="w-16 h-16 rounded-2xl bg-[#FFB800] items-center justify-center mr-4">
                  <Text className="text-black font-bold text-2xl">
                    {student.name[0]}
                  </Text>
                </View>
                <View>
                  <Text className="text-white font-bold text-xl">
                    {student.name}
                  </Text>
                  <Text className="text-stone-500">{student.className}</Text>
                </View>
              </View>

              <View className="flex-row justify-between border-t border-stone-800 pt-4">
                <View>
                  <Text className="text-stone-500 text-[10px] uppercase font-bold">
                    Monthly Fee
                  </Text>
                  <Text className="text-white font-bold">
                    RS {student.adminFee}
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="text-stone-500 text-[10px] uppercase font-bold">
                    Total Collected
                  </Text>
                  <Text className="text-[#FFB800] font-bold">
                    RS {totalPaid}
                  </Text>
                </View>
              </View>
            </View>

            {/* Fee Management Title */}
            <View className="flex-row justify-between items-center mb-4 px-1">
              <Text className="text-white font-bold text-base">
                Fee History {currentYear}
              </Text>
              <View className="bg-green-500/10 px-3 py-1 rounded-full">
                <Text className="text-green-500 text-[10px] font-bold">
                  {student.paidMonths?.length || 0} Months Paid
                </Text>
              </View>
            </View>

            {/* Months Grid */}
            <View className="flex-row flex-wrap justify-between">
              {monthNames.map((month, index) => {
                const monthKey = `${currentYear}-${index + 1}`;
                const isPaid = student.paidMonths?.includes(monthKey);
                const isFuture = index > currentMonthIndex;

                return (
                  <Pressable
                    key={month}
                    onPress={() => toggleMonthPayment(index)}
                    className={`w-[31%] mb-3 p-4 rounded-2xl border items-center justify-center ${
                      isPaid
                        ? "bg-green-500/20 border-green-500/50"
                        : "bg-stone-900 border-stone-800"
                    } ${isFuture ? "opacity-40" : "opacity-100"}`}
                  >
                    <Ionicons
                      name={isPaid ? "checkmark-circle" : "ellipse-outline"}
                      size={18}
                      color={isPaid ? "#22c55e" : "#57534e"}
                    />
                    <Text
                      className={`text-[11px] font-bold mt-1 ${isPaid ? "text-green-500" : "text-stone-400"}`}
                    >
                      {month.substring(0, 3)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View className="mt-8 mb-10">
              <Pressable
                onPress={() => {
                  Alert.alert(
                    "Delete Student",
                    "Are you sure you want to remove this student permanently?",
                    [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Delete",
                        style: "destructive",
                        onPress: () => onDeleteStudent(student.id),
                      },
                    ],
                  );
                }}
                className="flex-row items-center justify-center bg-red-500/10 p-4 rounded-2xl border border-red-500/20"
              >
                <Ionicons name="trash-outline" size={18} color="#ef4444" />
                <Text className="text-red-500 font-bold ml-2">
                  Remove Student
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

export default StudentDetailsPopup;
