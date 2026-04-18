import Slider from "@react-native-community/slider";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const [age, setAge] = useState(20);
  const [weight, setWeight] = useState(60);
  const [height, setHeight] = useState(170);
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    const h = height / 100;
    const result = weight / (h * h);
    setBmi(result);
  };

  const getStatus = () => {
    if (!bmi) return "";

    if (bmi < 18.5) return "Maigreur";
    if (bmi < 25) return "Normal";
    if (bmi < 30) return "Surpoids";
    return "Obésité";
  };

  const getAdvice = () => {
    if (!bmi) return "";

    if (bmi < 18.5) {
      return "Mange plus de protéines, fais de la musculation et augmente les calories.";
    }
    if (bmi < 25) {
      return "Continue ton mode de vie sain alimentation équilibrée + sport.";
    }
    if (bmi < 30) {
      return "Réduis sucre et fast-food, fais du cardio 3-4x/semaine.";
    }
    return "Consulte un médecin, change alimentation + activité physique régulière.";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BMI Calculator</Text>

      <Text style={styles.label}>Age: {age}</Text>
      <Slider
        minimumValue={10}
        maximumValue={80}
        value={age}
        step={1}
        onValueChange={setAge}
      />

      <Text style={styles.label}>Weight: {weight} kg</Text>
      <Slider
        minimumValue={30}
        maximumValue={150}
        value={weight}
        step={1}
        onValueChange={setWeight}
      />

      <Text style={styles.label}>Height: {height} cm</Text>
      <Slider
        minimumValue={120}
        maximumValue={220}
        value={height}
        step={1}
        onValueChange={setHeight}
      />

      <TouchableOpacity style={styles.btn} onPress={calculateBMI}>
        <Text style={styles.btnText}>Calculate BMI</Text>
      </TouchableOpacity>

      {bmi && (
        <View style={styles.resultBox}>
          <Text style={styles.result}>BMI: {bmi.toFixed(1)}</Text>
          <Text style={styles.status}>{getStatus()}</Text>
          <Text style={styles.advice}>{getAdvice()}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 28,
    color: "white",
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  label: {
    color: "#94a3b8",
    marginTop: 15,
  },

  btn: {
    marginTop: 20,
    backgroundColor: "#38bdf8",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  btnText: {
    color: "#0f172a",
    fontWeight: "bold",
  },

  resultBox: {
    marginTop: 25,
    padding: 15,
    backgroundColor: "#1e293b",
    borderRadius: 12,
  },

  result: {
    fontSize: 22,
    color: "white",
    fontWeight: "bold",
  },

  status: {
    fontSize: 18,
    marginTop: 5,
    color: "#38bdf8",
  },

  advice: {
    marginTop: 10,
    color: "#cbd5e1",
  },
});