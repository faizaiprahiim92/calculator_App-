import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";

export default function App() {
  // input = waxa user-ku qoray (expression)
  // result = natiijada xisaabta
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  // Marka button la taabto (tusaale: 7, +, . . .)
  const handlePress = (value) => {
    setInput(input + value);
  };

  // C = tir nadiifinta
  const handleClear = () => {
    setInput("");
    setResult("");
  };

  // ⌫ = hal xarf ka saarid (backspace)
  const handleBackspace = () => {
    setInput(input.slice(0, -1));
  };

  // = = samee xisaab
  const handleEqual = () => {
    try {
      setResult(eval(input).toString()); // eval = xisaabi expression
    } catch (error) {
      setResult("Error"); // haddii qalad dhaco
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Screen-ka calculator-ka */}
        <View style={styles.display}>
          <Text style={styles.input}>{input}</Text>
          <Text style={styles.result}>{result}</Text>
        </View>

        {/* Row 1: C, ⌫, ÷, × */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonC} onPress={handleClear}>
            <Text style={styles.buttonText}>C</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={handleBackspace}>
            <Text style={styles.buttonText}>⌫</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("/")}>
            <Text style={styles.buttonText}>÷</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("*")}>
            <Text style={styles.buttonText}>×</Text>
          </TouchableOpacity>
        </View>

        {/* Row 2: 7,8,9,- */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("7")}><Text style={styles.buttonText}>7</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("8")}><Text style={styles.buttonText}>8</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("9")}><Text style={styles.buttonText}>9</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("-")}><Text style={styles.buttonText}>−</Text></TouchableOpacity>
        </View>

        {/* Row 3: 4,5,6,+ */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("4")}><Text style={styles.buttonText}>4</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("5")}><Text style={styles.buttonText}>5</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("6")}><Text style={styles.buttonText}>6</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("+")}><Text style={styles.buttonText}>+</Text></TouchableOpacity>
        </View>

        {/* Row 4: 1,2,3,= */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("1")}><Text style={styles.buttonText}>1</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("2")}><Text style={styles.buttonText}>2</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress("3")}><Text style={styles.buttonText}>3</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonEqual} onPress={handleEqual}>
            <Text style={styles.buttonText}>=</Text>
          </TouchableOpacity>
        </View>

        {/* Row 5: 0, . */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonZero} onPress={() => handlePress("0")}>
            <Text style={styles.buttonText}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress(".")}>
            <Text style={styles.buttonText}>.</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// Styling
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, backgroundColor: "#fff", justifyContent: "flex-end" },
  display: { padding: 20, alignItems: "flex-end" },
  input: { fontSize: 30, color: "#000" },
  result: { fontSize: 40, color: "green", marginTop: 10 },
  row: { flexDirection: "row", justifyContent: "space-around", margin: 5 },
  button: {
    flex: 1, margin: 5, backgroundColor: "#ddd",
    padding: 20, borderRadius: 50, alignItems: "center",
  },
  buttonC: {
    flex: 1, margin: 5, backgroundColor: "#f55",
    padding: 20, borderRadius: 50, alignItems: "center",
  },
  buttonZero: {
    flex: 2, margin: 5, backgroundColor: "#ddd",
    padding: 20, borderRadius: 50, alignItems: "center",
  },
  buttonEqual: {
    flex: 1, margin: 5, backgroundColor: "green",
    padding: 20, borderRadius: 50, alignItems: "center",
  },
  buttonText: { fontSize: 24, color: "#000" },
});
