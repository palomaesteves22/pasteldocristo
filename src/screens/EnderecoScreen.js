import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function EnderecosScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Meus Endereços
      </Text>

      <View style={styles.card}>
        <Text style={styles.tipo}>Casa</Text>
        <Text>Rua das Flores, 123</Text>
        <Text>Vinhedo - SP</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.tipo}>Trabalho</Text>
        <Text>Rua Central, 55</Text>
        <Text>Vinhedo - SP</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#F8F0D0',
    padding:15
  },

  titulo:{
    fontSize:24,
    fontWeight:'bold',
    marginBottom:20
  },

  card:{
    backgroundColor:'#fff',
    padding:15,
    marginBottom:15,
    borderRadius:10
  },

  tipo:{
    fontWeight:'bold',
    color:'#F9A825'
  }
});