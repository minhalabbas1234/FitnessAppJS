import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function InfoScreen({ route }) {
  const { exercise } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{exercise.name}</Text>
      <Image source={exercise.image} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>Description</Text>
      <Text style={styles.text}>{exercise.description}</Text>
      <Text style={styles.title}>Benefits</Text>
      <Text style={styles.text}>{exercise.benefits}</Text>
      <Text style={styles.title}>Body Part</Text>
      <Text style={styles.text}>{exercise.bodyPart}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#121212" },
  name: { fontSize: 24, fontWeight: "bold", color: "#fff", marginBottom: 10 },
  image: { width: "100%", height: 200, marginBottom: 10, borderRadius: 8 },
  title: { fontSize: 18, fontWeight: "bold", color: "#1E88E5", marginTop: 10 },
  text: { fontSize: 16, color: "#fff", marginBottom: 5 },
});
