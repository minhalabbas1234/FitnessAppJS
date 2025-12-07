import { FlatList, StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation, exercises, markCompleted }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.exercise}>
            <Text style={styles.name}>{item.name}</Text>
            <Image source={item.image} style={styles.image} />
            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Info", { exercise: item })}>
                <Text style={styles.buttonText}>Info</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Timer", { exercise: item })}>
                <Text style={styles.buttonText}>Timer</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={() => markCompleted(item)}>
                <Text style={styles.buttonText}>Complete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <TouchableOpacity style={[styles.button, { alignSelf: "stretch", marginTop: 20 }]} onPress={() => navigation.navigate("AddExercise")}>
        <Text style={styles.buttonText}>Add Exercise</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { alignSelf: "stretch", marginTop: 10 }]} onPress={() => navigation.navigate("Completed")}>
        <Text style={styles.buttonText}>Completed Exercises</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { alignSelf: "stretch", marginTop: 10 }]} onPress={() => navigation.navigate("Quotes")}>
        <Text style={styles.buttonText}>Motivational Quotes</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "black" },
  exercise: { marginBottom: 20, borderBottomWidth: 1, borderBottomColor: "#444", paddingBottom: 10 },
  name: { fontSize: 20, fontWeight: "bold", color: "white", marginBottom: 10 },
  image: { width: "100%", height: 150, marginBottom: 10, borderRadius: 10 },
  buttonsContainer: { flexDirection: "row", justifyContent: "space-between" },
  button: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 10,
    backgroundColor: "#1E1E1E",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { color: "white", fontWeight: "bold" },
});
