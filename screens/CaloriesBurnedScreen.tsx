import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from "react-native";
import { db, auth } from "../firebaseConfig";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { signOut } from "firebase/auth";

export default function CaloriesBurnedScreen({ navigation }: any) {
  const [totalCalories, setTotalCalories] = useState(0);

  useEffect(() => {
    const q = query(
      collection(db, "workouts"),
      where("userId", "==", auth.currentUser?.uid),
      where("completed", "==", true)
    );

    // Live listener
    const unsub = onSnapshot(q, (snap) => {
      let sum = 0;
      snap.forEach((doc) => {
        const data = doc.data();
        sum += data.calories || 0;
      });
      setTotalCalories(sum);
    });

    return unsub;
  }, []);

  /** LOGOUT FUNCTION */
  const handleLogout = () => {
    signOut(auth);
    navigation.replace("Login");
  };

  return (
    <ImageBackground
      source={require("../assets/bg.jpg")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.overlay}>

        {/* 🔙 Back Button */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        {/* 🔥 Main Content */}
        <Text style={styles.title}>Calories Burned</Text>

        <Text style={styles.calorieValue}>{totalCalories} kcal</Text>

        <Text style={styles.subText}>
          Great job! Keep burning those calories 🔥
        </Text>

        {/* 🚪 Logout Button */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, width: "100%", height: "100%" },

  overlay: {
    flex: 1,
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  backText: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },

  calorieValue: {
    fontSize: 55,
    fontWeight: "bold",
    color: "#1E90FF",
    textAlign: "center",
    marginBottom: 10,
  },

  subText: {
    fontSize: 18,
    color: "#fff",
    textAlign: "center",
    marginTop: 5,
  },

  logoutBtn: {
    marginTop: 40,
    backgroundColor: "#d9534f",
    paddingVertical: 12,
    borderRadius: 8,
    width: "60%",
    alignSelf: "center",
  },

  logoutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
