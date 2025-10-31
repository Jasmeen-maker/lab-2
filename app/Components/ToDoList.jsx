import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function ToDoList() {
  return (
    <ScrollView>
      <Pressable>
        <View style={[styles.task, styles.completed]}>
          <Text style={styles.taskText}>Do laundry</Text>
        </View>
      </Pressable>

      <Pressable>
        <View style={styles.task}>
          <Text style={styles.taskText}>Go to gym</Text>
        </View>
      </Pressable>

      <Pressable>
        <View style={[styles.task, styles.completed]}>
          <Text style={styles.taskText}>Walk dog</Text>
        </View>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  task: {
    padding: 14,               
    borderBottomWidth: 1,
    borderColor: "#bbb",       
    backgroundColor: "#fff",  
  },
  completed: {
    backgroundColor: "#d9f9d9",
  },
  taskText: {
    fontSize: 18,               
    color: "#333",              
  },
});
