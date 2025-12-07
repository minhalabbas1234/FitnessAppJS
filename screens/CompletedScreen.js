import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

export default function CompletedScreen({ completed }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={completed}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.text}>{item.name}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.text}>No completed exercises yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "black", padding: 20 },
  item: { marginBottom: 15 },
  text: { color: "white", fontSize: 20, textAlign: "center" },
});
