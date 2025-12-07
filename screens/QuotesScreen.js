import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from '@expo/vector-icons';

const quotes = [
  "The only bad workout is the one you didn't do.",
  "Push yourself because no one else is going to do it for you.",
  "Sweat is just fat crying.",
  "Train insane or remain the same.",
];

export default function QuotesScreen() {
  const [index, setIndex] = useState(0);

  const nextQuote = () => {
    setIndex((prev) => (prev + 1) % quotes.length); // loop back to first
  };

  return (
    <View style={styles.container}>
      <Text style={styles.quoteText}>{quotes[index]}</Text>

      <TouchableOpacity style={styles.nextButton} onPress={nextQuote}>
        <Ionicons name="arrow-forward-circle-outline" size={50} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "black", padding: 20 },
  quoteText: { color: "white", fontSize: 24, textAlign: "center", marginBottom: 40 },
  nextButton: { position: "absolute", bottom: 50 },
});
