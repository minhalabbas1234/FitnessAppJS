import React, { useState, useEffect } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { Asset } from "expo-asset";

import HomeScreen from "./screens/HomeScreen";
import AddExerciseScreen from "./screens/AddExerciseScreen";
import CompletedScreen from "./screens/CompletedScreen";
import InfoScreen from "./screens/InfoScreen";
import QuotesScreen from "./screens/QuotesScreen";
import TimerScreen from "./screens/TimerScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Preload images
const images = {
  pushup: require("./assets/pushup.png"),
  squats: require("./assets/squats.png"),
  plank: require("./assets/plank.png"),
  bicep_curls: require("./assets/bicep_curls.png"),
  tricep_dips: require("./assets/tricep_dips.png"),
  lunges: require("./assets/lunges.png"),
};

// Stack navigator for Home (to navigate to Info/Timer)
function HomeStack({ exercises, markCompleted, addExercise }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "black" },
        headerTintColor: "white",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Stack.Screen name="Home">
        {(props) => (
          <HomeScreen
            {...props}
            exercises={exercises}
            markCompleted={markCompleted}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Info" component={InfoScreen} />
      <Stack.Screen name="Timer" component={TimerScreen} />
      <Stack.Screen name="AddExercise">
        {(props) => <AddExerciseScreen {...props} addExercise={addExercise} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function App() {
  const [exercises, setExercises] = useState([
    { id: 1, name: "Push Ups", description: "Do 3 sets of 10 push ups.", benefits: "Strengthens chest, shoulders, and triceps.", bodyPart: "Upper body", image: images.pushup },
    { id: 2, name: "Squats", description: "Do 3 sets of 15 squats.", benefits: "Strengthens legs and glutes.", bodyPart: "Lower body", image: images.squats },
    { id: 3, name: "Plank", description: "Hold plank for 60 seconds.", benefits: "Strengthens core.", bodyPart: "Core", image: images.plank },
    { id: 4, name: "Bicep Curls", description: "3 sets of 12 curls.", benefits: "Strengthens biceps.", bodyPart: "Arms", image: images.bicep_curls },
    { id: 5, name: "Tricep Dips", description: "3 sets of 10 dips.", benefits: "Strengthens triceps.", bodyPart: "Arms", image: images.tricep_dips },
    { id: 6, name: "Lunges", description: "3 sets of 12 per leg.", benefits: "Strengthens legs and glutes.", bodyPart: "Lower body", image: images.lunges },
  ]);

  const [completed, setCompleted] = useState([]);

  // Preload all assets on mount
  useEffect(() => {
    const cacheImages = Object.values(images).map((img) => Asset.fromModule(img).downloadAsync());
    Promise.all(cacheImages);
  }, []);

  const addExercise = (exercise) => {
    setExercises([...exercises, { id: exercises.length + 1, ...exercise }]);
  };

  const markCompleted = (exercise) => {
    setCompleted([...completed, exercise]);
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: { backgroundColor: "black" },
          tabBarActiveTintColor: "#1E88E5",
          tabBarInactiveTintColor: "white",
        }}
      >
        <Tab.Screen name="HomeTab" options={{ tabBarLabel: "Home" }}>
          {() => <HomeStack exercises={exercises} markCompleted={markCompleted} addExercise={addExercise} />}
        </Tab.Screen>
        <Tab.Screen name="AddExerciseTab" options={{ tabBarLabel: "Add Exercise" }}>
          {() => <AddExerciseScreen addExercise={addExercise} />}
        </Tab.Screen>
        <Tab.Screen name="CompletedTab" options={{ tabBarLabel: "Completed" }}>
          {() => <CompletedScreen completed={completed} />}
        </Tab.Screen>
        <Tab.Screen name="QuotesTab" options={{ tabBarLabel: "Quotes" }} component={QuotesScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
