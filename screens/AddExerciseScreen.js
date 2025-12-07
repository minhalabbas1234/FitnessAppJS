import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function AddExerciseScreen({ addExercise, navigation }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (name && description) {
      addExercise({ name, description, benefits: "", bodyPart: "", image: null });
      setName("");
      setDescription("");
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Exercise Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Enter exercise name" placeholderTextColor="#888" />

      <Text style={styles.label}>Description</Text>
      <TextInput style={styles.input} value={description} onChangeText={setDescription} placeholder="Enter description" placeholderTextColor="#888" />

      <TouchableOpacity style={styles.button} onPress={handleAdd}>
        <Text style={styles.buttonText}>Add Exercise</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "black", padding: 20 },
  label: { color: "white", fontSize: 18, marginBottom: 5 },
  input: { width: "80%", borderWidth: 1, borderColor: "#555", padding: 10, borderRadius: 8, color: "white", marginBottom: 15 },
  button: { backgroundColor: "#1E1E1E", paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8, marginTop: 10 },
  buttonText: { color: "white", fontWeight: "bold", textAlign: "center" },
});
