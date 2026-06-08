import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function FormasPagamentoScreen() {

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Formas de Pagamento
      </Text>

      <TouchableOpacity style={styles.opcao}>
        <Text>PIX</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.opcao}>
        <Text>Cartão de Crédito</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.opcao}>
        <Text>Cartão de Débito</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.opcao}>
        <Text>Dinheiro</Text>
      </TouchableOpacity>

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
    fontSize:26,
    fontWeight:'bold',
    marginBottom:20
  },

  opcao:{
    backgroundColor:'#fff',
    padding:18,
    marginBottom:10,
    borderRadius:10
  }
});