import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./screens/HomeScreen";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import Dashboard from "./screens/Dashboard";
import AddWorkoutScreen from "./screens/AddWorkoutScreen";
import CaloriesBurnedScreen from "./screens/CaloriesBurnedScreen";

// Navigation types
export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Signup: undefined;
  Dashboard: undefined;
  AddWorkout: undefined;
  CaloriesBurned: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {/* Start Screen */}
        <Stack.Screen name="Home" component={HomeScreen} />

        {/* Auth Screens */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />

        {/* App Screens */}
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="AddWorkout" component={AddWorkoutScreen} />
        <Stack.Screen name="CaloriesBurned" component={CaloriesBurnedScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
