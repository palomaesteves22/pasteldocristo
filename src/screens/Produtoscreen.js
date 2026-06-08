import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function ProdutoScreen() {

  return (
    <View style={styles.container}>

      <Image
        source={{ uri: 'https://via.placeholder.com/800x600?text=Pastel+de+Carne' }}
        style={styles.imagem}
      />

      <Text style={styles.nome}>
        Pastel de Carne
      </Text>

      <Text style={styles.preco}>
        R$ 13,00
      </Text>

      <Text style={styles.descricao}>
        Delicioso pastel recheado com carne moída
        temperada e preparado na hora.
      </Text>

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.textoBotao}>
          ADICIONAR AO CARRINHO
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#F8F0D0'
  },

  imagem:{
    width:'100%',
    height:300
  },

  nome:{
    fontSize:28,
    fontWeight:'bold',
    margin:15
  },

  preco:{
    fontSize:22,
    color:'#F9A825',
    marginHorizontal:15
  },

  descricao:{
    margin:15,
    fontSize:16
  },

  botao:{
    backgroundColor:'#F9A825',
    margin:15,
    padding:15,
    alignItems:'center',
    borderRadius:10
  },

  textoBotao:{
    color:'#fff',
    fontWeight:'bold'
  }
});