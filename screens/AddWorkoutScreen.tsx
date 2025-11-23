import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { db, auth } from "../firebaseConfig";
import { addDoc, collection } from "firebase/firestore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "AddWorkout">;

export default function AddWorkoutScreen({ navigation }: Props) {
  const [name, setName] = useState("");

  const saveWorkout = async () => {
    if (!name.trim()) return alert("Enter workout name");

    await addDoc(collection(db, "workouts"), {
      name,
      userId: auth.currentUser?.uid,
      date: new Date(),
      completed: false, // required for completion status
      calories: 0,      // will be updated when completed
    });

    navigation.goBack();
  };

  return (
    <ImageBackground
      source={require("../assets/bg.jpg")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.title}>Add Workout</Text>

        <TextInput
          style={styles.input}
          placeholder="Workout Name"
          placeholderTextColor="#666"
          onChangeText={setName}
          value={name}
        />
        
        <TouchableOpacity onPress={() => navigation.goBack()}>
           <Text style={{ color: "#fff", fontSize: 18 }}>← Back</Text>
           </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={saveWorkout}>
          <Text style={styles.buttonText}>Save Workout</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  title: {
    fontSize: 30,
    color: "#fff",
    textAlign: "center",
    marginBottom: 25,
    fontWeight: "bold",
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#1E90FF",
    paddingVertical: 14,
    borderRadius: 8,
    width: "75%",
    alignSelf: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});
