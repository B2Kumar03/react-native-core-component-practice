import React, { Component } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export class Index extends Component {
  render() {
    return (
      <SafeAreaView style={styles.safeContainer}>
        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View style={styles.box}>
            <Text style={styles.title}>SafeAreaView Example</Text>
            <Text style={styles.subtitle}>
              Content stays inside safe screen area.
            </Text>

            <TextInput placeholder="Enter your name" style={styles.input} />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }
}

export default Index;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },

  keyboardContainer: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  box: {
    backgroundColor: "#f2f2f2",
    padding: 20,
    borderRadius: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: "#555",
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
  },
});
