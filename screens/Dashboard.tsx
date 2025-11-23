import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ImageBackground,
} from "react-native";
import { db, auth } from "../firebaseConfig";
import {
  collection,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { signOut } from "firebase/auth";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "Dashboard">;

export default function Dashboard({ navigation }: Props) {
  const [workouts, setWorkouts] = useState<any[]>([]);

  useEffect(() => {
    const q = query(
      collection(db, "workouts"),
      where("userId", "==", auth.currentUser?.uid)
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const list: any[] = [];
      snapshot.forEach((doc) => list.push({ id: doc.id, ...doc.data() }));
      setWorkouts(list);
    });

    return unsub;
  }, []);

  /** DELETE WORKOUT */
  const deleteWorkout = async (id: string) => {
    await deleteDoc(doc(db, "workouts", id));
  };

  /** COMPLETE WORKOUT */
  const completeWorkout = async (id: string) => {
    const calories = Math.floor(Math.random() * 70) + 50;

    await updateDoc(doc(db, "workouts", id), {
      completed: true,
      calories,
    });
  };

  /** LOGOUT */
  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace("Login");
  };

  const renderWorkout = ({ item }: any) => (
    <View
      style={[
        styles.workoutItem,
        item.completed && { backgroundColor: "#1eaa3b99" },
      ]}
    >
      <Text style={styles.workoutText}>
        {item.name} {item.completed ? "(Completed)" : ""}
      </Text>

      <View style={styles.buttonsRow}>
        {!item.completed && (
          <TouchableOpacity
            style={styles.completeBtn}
            onPress={() => completeWorkout(item.id)}
          >
            <Text style={styles.btnText}>Complete</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => deleteWorkout(item.id)}
        >
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ImageBackground
      source={require("../assets/bg.jpg")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Your Workouts</Text>

        <FlatList
          data={workouts}
          keyExtractor={(item) => item.id}
          renderItem={renderWorkout}
        />

        <TouchableOpacity
          style={styles.calBtn}
          onPress={() => navigation.navigate("CaloriesBurned")}
        >
          <Text style={styles.btnText}>Calories Burned</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate("AddWorkout")}
        >
          <Text style={styles.btnText}>Add Workout</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, width: "100%", height: "100%" },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    padding: 20,
  },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
    marginBottom: 10,
  },

  backText: {
    color: "#fff",
    fontSize: 18,
  },

  logoutText: {
    color: "red",
    fontSize: 18,
    fontWeight: "bold",
  },

  title: {
    fontSize: 32,
    color: "#fff",
    textAlign: "center",
    marginVertical: 10,
  },

  workoutItem: {
    backgroundColor: "#ffffffaa",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  workoutText: {
    fontSize: 18,
    marginBottom: 10,
    color: "#000",
  },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  completeBtn: {
    backgroundColor: "#28a745",
    padding: 10,
    borderRadius: 6,
    width: "48%",
  },

  deleteBtn: {
    backgroundColor: "#d9534f",
    padding: 10,
    borderRadius: 6,
    width: "48%",
  },

  calBtn: {
    backgroundColor: "#ff9800",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },

  addBtn: {
    backgroundColor: "#1E90FF",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },

  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
