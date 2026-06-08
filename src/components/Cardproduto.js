import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function CardProduto({ produto }) {
  return (
    <TouchableOpacity style={styles.card}>

      <Image
        source={produto.imagem}
        style={styles.imagem}
      />

      <Text style={styles.nome}>
        {produto.nome}
      </Text>

      <Text style={styles.preco}>
        R${produto.preco},00
      </Text>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card:{
    backgroundColor:'#fff',
    width:160,
    marginBottom:15,
    borderRadius:10,
    overflow:'hidden',
    elevation:4
  },

  imagem:{
    width:'100%',
    height:110
  },

  nome:{
    fontSize:15,
    fontWeight:'bold',
    padding:8
  },

  preco:{
    color:'#F9A825',
    fontWeight:'bold',
    paddingHorizontal:8,
    paddingBottom:10
  }
});