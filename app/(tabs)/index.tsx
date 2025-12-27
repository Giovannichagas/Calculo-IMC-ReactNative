import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App(){
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');

  function handleSubmit(){
    const alt = parseFloat(altura.replace(',', '.'));
    const pesoNum = parseFloat(peso.replace(',', '.'));
    const imc = parseFloat((pesoNum / (alt * alt)*10000).toFixed(2));

    
    if(imc < 18.5){
      alert(`Seu IMC é ${imc} e você está abaixo do peso.`);
    }else if(imc >= 18.5 && imc < 25){
      alert(`Seu IMC é ${imc} e você está com o peso ideal.`);
    }else if(imc >= 25 && imc < 30){
      alert(`Seu IMC é ${imc} e você está com sobrepeso.`);
    }else
      alert(`Seu IMC é ${imc} e você está com obesidade.`);
  }
    

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calcule seu IMC</Text>

      <TextInput
        style={styles.input}
        value={peso}
        onChangeText={ (peso) => setPeso(peso)}
        placeholder="Peso em KG"
        keyboardType='numeric'
      />

      <TextInput
        style={styles.input}
        value={altura}
        onChangeText={ (altura) => setAltura(altura)}
        placeholder="Altura em cm"
        keyboardType='numeric'
      />
      
      <TouchableOpacity 
      style={styles.button}
      onPress={ handleSubmit}
      >
        <Text style={styles.buttonText}>Calcular IMC</Text>
      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1
  },
  title:{
    fontSize: 30,
    textAlign: 'center',
    marginTop: 25
  },
  input:{
    backgroundColor: '#121212',
    borderRadius: 10,
    margin: 15,
    padding: 10,
    color: '#ffffff',
    fontSize: 20
  },
  button:{
    justifyContent: 'center',
    alignItems: 'center',
    margin: 15,
    borderRadius: 10,
    backgroundColor: '#41aef4',
    padding: 10
  },
  buttonText:{
    color: '#ffffff',
    fontSize: 25
  }

});
