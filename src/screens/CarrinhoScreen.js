import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function CarrinhoScreen() {

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Meu Carrinho
      </Text>

      <View style={styles.item}>
        <Text>Pastel de Carne</Text>
        <Text>R$13,00</Text>
      </View>

      <View style={styles.item}>
        <Text>Caldo de Cana</Text>
        <Text>R$10,00</Text>
      </View>

      <Text style={styles.total}>
        Total: R$23,00
      </Text>

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.textoBotao}>
          FINALIZAR PEDIDO
        </Text>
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

  item:{
    flexDirection:'row',
    justifyContent:'space-between',
    backgroundColor:'#fff',
    padding:15,
    marginBottom:10,
    borderRadius:10
  },

  total:{
    fontSize:22,
    fontWeight:'bold',
    marginTop:20
  },

  botao:{
    backgroundColor:'#F9A825',
    marginTop:30,
    padding:15,
    alignItems:'center',
    borderRadius:10
  },

  textoBotao:{
    color:'#fff',
    fontWeight:'bold'
  }
});