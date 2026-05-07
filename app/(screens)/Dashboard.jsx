import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Dimensions, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navigation from "../components/Navigation";
import NotificationPopup from "../components/NotificationPopup";
import StreakPopup from "../components/StreakPopup";
import { streakUtils } from "../utils/streakUtils";
import { studentUtils } from "../utils/studentUtils";
const { width } = Dimensions.get("window");

const Dashboard = () => {
  const activityData = Array.from({ length: 140 }, () => Math.random() > 0.7);

  const [showStreakPopup, setShowStreakPopup] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(12);
  const [showStreakModal, setShowStreakModal] = useState(false);
  const [isTodayTaskDone, setIsTodayTaskDone] = useState(true);
  
  const [studentStats, setStudentStats] = useState({
    totalStudents: 0,
    paidStudents: 0,
    unpaidStudents: 0
  });
  const [statsLoading, setStatsLoading] = useState(true);

  const handleNotificationPress = () => {
    setShowStreakModal(true);
  };

  const fetchStudentStats = async () => {
    try {
      setStatsLoading(true);
      const allStudents = await studentUtils.getAllStudents();
      const paidStudents = await studentUtils.getStudentsByStatus('Paid');
      const unpaidStudents = await studentUtils.getStudentsByStatus('Unpaid');
      
      setStudentStats({
        totalStudents: allStudents.length,
        paidStudents: paidStudents.length,
        unpaidStudents: unpaidStudents.length
      });
    } catch (error) {
      console.error("Error fetching student stats:", error);
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    const checkStreakPopup = async () => {
      try {
        const shouldShow = await streakUtils.shouldShowPopup();
        if (shouldShow) {
          const streakData = await streakUtils.getStreakData();
          setCurrentStreak(streakData.currentStreak);
          setShowStreakPopup(true);
        } else {
          const streakData = await streakUtils.getStreakData();
          setCurrentStreak(streakData.currentStreak);
        }
      } catch (error) {
        console.error("Error checking streak popup:", error);
      }
    };

    checkStreakPopup();
    fetchStudentStats();
  }, []);

  const handleStreakUpdate = async () => {
    try {
      const newStreak = await streakUtils.updateStreak();
      setCurrentStreak(newStreak);
    } catch (error) {
      console.error("Error updating streak:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchStudentStats();
    }, [])
  );
  const [active, setActive] = useState(null);

  const handlePress = (type) => {
    setActive(type);

    if (type === "student") {
      router.push({ pathname: "/Students" });
    } else if (type === "teacher") {
      router.push({ pathname: "/Teachers" });
    }

    setTimeout(() => {
      setActive(null);
    }, 150);
  };
  const tabs = [
    { key: "All", label: "Students", icon: "people-outline" },
    { key: "Teachers", label: "Teachers", icon: "school-outline" },
    { key: "Paid", label: "Paid", icon: "card-outline" },
    { key: "Unpaid", label: "Unpaid", icon: "alert-circle-outline" },
    { key: "Notes", label: "Notes", icon: "journal-outline" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#0f0f0f]">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 p-5">
        {/* Header Section */}
        <View className="mb-8 mt-4 flex-row justify-between items-center px-5">
          <View>
            <Text className="text-stone-500 text-sm font-medium uppercase tracking-widest">
              Overview
            </Text>
            <Text className="text-white font-bold text-3xl mt-1">
              Hey, Educator
            </Text>
          </View>

          <Pressable
            onPress={handleNotificationPress}
            className="w-12 h-12 rounded-full bg-stone-800 border border-stone-700 items-center justify-center relative"
          >
            <Ionicons name="notifications-outline" size={24} color="white" />

            {!isTodayTaskDone && (
              <View className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full border-2 border-stone-800" />
            )}
          </Pressable>
        </View>

        {/* Streak Notification Popup */}
        <NotificationPopup
          visible={showStreakModal}
          onClose={() => setShowStreakModal(false)}
          isStreakDone={isTodayTaskDone}
          streakCount={12}
        />

        {/* Stats Grid */}
        <View className="flex-row gap-4 mb-8">
          {/* Main Card */}
          <View className="flex-1 bg-[#FFB800] rounded-[32px] p-6 h-[240px] justify-between">
            <View className="bg-black/10 self-start p-2 rounded-xl">
              <Ionicons name="stats-chart" size={20} color="black" />
            </View>
            <View>
              <Text className="text-black/60 text-lg font-semibold">
                Total Students
              </Text>
              <Text className="text-black text-5xl font-black">
                {statsLoading ? "..." : studentStats.totalStudents}
              </Text>
            </View>
          </View>

          {/* Side Cards */}
          <View className="flex-1 gap-4">
            <View className="flex-1 bg-stone-900 border border-stone-800 rounded-[28px] p-5 justify-center">
              <Text className="text-stone-400 text-xs font-medium">Paid</Text>
              <Text className="text-white text-2xl font-bold">
                {statsLoading ? "..." : studentStats.paidStudents}
              </Text>
              <View className="h-1 w-8 bg-green-500 mt-2 rounded-full" />
            </View>

            <View className="flex-1 bg-stone-900 border border-stone-800 rounded-[28px] p-5 justify-center">
              <Text className="text-stone-400 text-xs font-medium">Unpaid</Text>
              <Text className="text-white text-2xl font-bold">
                {statsLoading ? "..." : studentStats.unpaidStudents}
              </Text>
              <View className="h-1 w-8 bg-red-500 mt-2 rounded-full" />
            </View>
          </View>
        </View>

        {/* Quick Actions*/}
        <Text className="text-white font-semibold mb-4 ml-1">
          Quick Actions
        </Text>
        <View className="w-full flex-row items-center justify-between mb-8">
          {tabs.map((item) => (
            <Pressable
              key={item.key}
              onPress={() => {
                if (
                  item.key === "Paid" ||
                  item.key === "Unpaid" ||
                  item.key === "All"
                ) {
                  router.push({
                    pathname: "/Students",
                    params: { initialFilter: item.key },
                  });
                } else if (item.key === "Teachers") {
                  router.push({
                    pathname: "/Teachers",
                    params: { initialFilter: item.key },
                  });
                } else if (item.key === "Notes") {
                  router.push({
                    pathname: "/CommingSoon",
                    params: { initialFilter: item.key },
                  });
                }
              }}
              className="items-center justify-center"
            >
              {({ pressed }) => (
                <>
                  <View
                    style={{ backgroundColor: pressed ? "#FFB800" : "#1c1917" }}
                    className="w-[60px] h-[60px] rounded-2xl items-center justify-center border border-stone-800"
                  >
                    <Ionicons
                      name={item.icon}
                      size={24}
                      color={pressed ? "black" : "#FFB800"}
                    />
                  </View>
                  <Text className="text-stone-500 text-[10px] mt-2 font-medium">
                    {item.label}
                  </Text>
                </>
              )}
            </Pressable>
          ))}
        </View>

        {/* Teaching Activity */}
        <View className="bg-stone-900/50 p-6 rounded-[32px] border border-stone-800">
          <View className="flex-row justify-between items-center mb-6">
            <View>
              <Text className="text-white font-bold text-base">
                Teaching Activity
              </Text>
              <Text className="text-stone-500 text-xs">
                Based on daily sessions
              </Text>
            </View>
            <View className="bg-stone-800 px-3 py-1 rounded-full">
              <Text className="text-yellow-500 text-[10px] font-bold">
                2026
              </Text>
            </View>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-col flex-wrap h-[110px]">
              {activityData.map((isActive, index) => (
                <View
                  key={index}
                  className={`w-[12px] h-[12px] m-[2px] rounded-[3px] ${
                    isActive ? "bg-[#FFB800]" : "bg-stone-800"
                  }`}
                />
              ))}
            </View>
          </ScrollView>

          <View className="flex-row justify-between mt-4 items-center border-t border-stone-800 pt-4">
            <Text className="text-stone-600 text-[10px] font-bold">
              STREAK: {currentStreak} DAYS
            </Text>
            <View className="flex-row items-center gap-2">
              <Text className="text-stone-600 text-[10px]">Less</Text>
              <View className="flex-row gap-1">
                {[0.2, 0.5, 0.8, 1].map((op, i) => (
                  <View
                    key={i}
                    style={{ opacity: op }}
                    className="w-2.5 h-2.5 bg-[#FFB800] rounded-[2px]"
                  />
                ))}
              </View>
              <Text className="text-stone-600 text-[10px]">More</Text>
            </View>
          </View>
        </View>

        {/* Quick Add Card */}
        <View className="bg-stone-900/50 p-6 rounded-[32px] border border-stone-800 mt-6 mb-32">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-6">
            <View>
              <Text className="text-white font-bold text-base">
                Quick Create
              </Text>

              <Text className="text-stone-500 text-xs mt-1">
                Add new records instantly
              </Text>
            </View>

            <View className="w-10 h-10 rounded-2xl bg-yellow-500/10 items-center justify-center border border-yellow-500/20">
              <Ionicons name="sparkles-outline" size={20} color="#FFB800" />
            </View>
          </View>

          {/* Buttons */}
          <View className="flex-row gap-4">
            {/* ADD STUDENT */}
            <Pressable
              onPress={() => handlePress("student")}
              className={`flex-1 rounded-[26px] p-5 border ${
                active === "student"
                  ? "bg-[#FFB800]"
                  : "bg-stone-800 border-stone-700"
              }`}
              style={({ pressed }) => ({
                transform: [{ scale: pressed ? 0.97 : 1 }],
              })}
            >
              <View
                className={`w-12 h-12 rounded-2xl items-center justify-center mb-5 ${
                  active === "student" ? "bg-black/10" : "bg-stone-700"
                }`}
              >
                <Ionicons
                  name="people"
                  size={24}
                  color={active === "student" ? "black" : "#FFB800"}
                />
              </View>

              <Text
                className={`text-lg font-black ${
                  active === "student" ? "text-black" : "text-white"
                }`}
              >
                Add Student
              </Text>

              <Text
                className={`text-xs mt-1 leading-5 ${
                  active === "student" ? "text-black/60" : "text-stone-400"
                }`}
              >
                Register and manage new students quickly.
              </Text>
            </Pressable>

            {/* ADD TEACHER */}
            <Pressable
              onPress={() => handlePress("teacher")}
              className={`flex-1 rounded-[26px] p-5 border ${
                active === "teacher"
                  ? "bg-[#FFB800]"
                  : "bg-stone-800 border-stone-700"
              }`}
              style={({ pressed }) => ({
                transform: [{ scale: pressed ? 0.97 : 1 }],
              })}
            >
              <View
                className={`w-12 h-12 rounded-2xl items-center justify-center mb-5 ${
                  active === "teacher" ? "bg-black/10" : "bg-stone-700"
                }`}
              >
                <Ionicons
                  name="school"
                  size={24}
                  color={active === "teacher" ? "black" : "#FFB800"}
                />
              </View>

              <Text
                className={`text-lg font-black ${
                  active === "teacher" ? "text-black" : "text-white"
                }`}
              >
                Add Teacher
              </Text>

              <Text
                className={`text-xs mt-1 leading-5 ${
                  active === "teacher" ? "text-black/60" : "text-stone-400"
                }`}
              >
                Create teacher profiles and assign classes.
              </Text>
            </Pressable>
          </View>
        </View>
        <View className="h-5" />
      </ScrollView>

      {/* Streak Popup */}
      <StreakPopup
        visible={showStreakPopup}
        onClose={() => setShowStreakPopup(false)}
        currentStreak={currentStreak}
        onStreakUpdate={handleStreakUpdate}
      />

      <Navigation />
    </SafeAreaView>
  );
};

export default Dashboard;
