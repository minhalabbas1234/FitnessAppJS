import React, { useState, useEffect } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function TimerScreen({ route }) {
  const { exercise } = route.params;
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (running) {
      interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else if (!running && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [running, seconds]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{exercise.name} Timer</Text>
      <Text style={styles.timer}>{seconds}s</Text>
      <Button title={running ? "Pause" : "Start"} onPress={() => setRunning(!running)} />
      <Button title="Reset" onPress={() => setSeconds(0)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "black" },
  title: { fontSize: 24, fontWeight: "bold", color: "white", marginBottom: 20 },
  timer: { fontSize: 48, fontWeight: "bold", color: "white", marginBottom: 20 },
});
