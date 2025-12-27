import React from "react";
import { StyleSheet } from "react-native";

export default function App(){
  return (
    <view style={styles.container}>
      <text style={styles.titulo}>App Tab</text>
      <text>Conteúdo da aba principal</text>
    </view>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#ff0000',
    justifyContent: 'center',
    alignItems: 'center'
  },
  titulo:{
    fontSize: 30,
    color: '#ffffff'
  }
});