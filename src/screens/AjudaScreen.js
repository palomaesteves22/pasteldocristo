import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function AjudaScreen() {

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Central de Ajuda
      </Text>

      <Text style={styles.texto}>
        Telefone:
      </Text>

      <Text style={styles.info}>
        (19) 99999-9999
      </Text>

      <Text style={styles.texto}>
        Email:
      </Text>

      <Text style={styles.info}>
        contato@pasteldocristo.com
      </Text>

      <Text style={styles.texto}>
        Horário de Atendimento:
      </Text>

      <Text style={styles.info}>
        Segunda a Domingo
      </Text>

      <Text style={styles.info}>
        18h às 23h
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#F8F0D0',
    padding:20
  },

  titulo:{
    fontSize:28,
    fontWeight:'bold',
    marginBottom:25
  },

  texto:{
    fontSize:18,
    fontWeight:'bold',
    marginTop:15
  },

  info:{
    fontSize:16,
    marginTop:5
  }
});