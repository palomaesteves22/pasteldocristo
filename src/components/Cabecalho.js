import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function Cabecalho({ titulo }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        {titulo}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    backgroundColor:'#F9A825',
    padding:20,
    alignItems:'center'
  },

  titulo:{
    color:'#fff',
    fontSize:22,
    fontWeight:'bold'
  }
});