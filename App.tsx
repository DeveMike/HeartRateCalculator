import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';

export default function App() {
  const [age, setage] = useState<string>("")

  const ageAsNumber: number = !isNaN(Number(age))===true ? Number(age) : NaN
  const lower: number = (220 - ageAsNumber) * 0.65
  const upper: number = (220 - ageAsNumber) * 0.85
    
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>
      <Text style={styles.label}>Enter your age:</Text>
      <TextInput
       placeholder= 'Enter age'
       keyboardType ='number-pad'
       style={styles.input}
       value={age}
       onChangeText={setage}
       
      />

      <Text style={styles.result}>Lower limit: {isNaN(lower) ? "0.00" : lower.toFixed(2)} bpm</Text>
      <Text style={styles.result}>Upper limit: {isNaN(upper) ? "0.00" : upper.toFixed(2)} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#efe0e0ff',
    justifyContent: 'center',
    padding: 20,
  },

  heading:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,

  },

  label:{
    fontSize: 13,
    marginBottom: 6,
  },

  input:{
    width: 94,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 8,
    backgroundColor: '#fff',
    marginBottom: 20,

  },

  result:{
    fontSize: 14
  }
});
