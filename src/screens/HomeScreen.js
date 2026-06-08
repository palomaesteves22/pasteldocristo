import React from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet
} from 'react-native';

import CardProduto from '../components/Cardproduto';

import produtos from '../data/produtos';

export default function HomeScreen() {

  return (
    <ScrollView style={styles.container}>

      <Image
        source={{ uri: 'https://via.placeholder.com/200x100?text=Logo' }}
        style={styles.logo}
      />

      <Image
        source={{ uri: 'https://via.placeholder.com/800x200?text=Banner+1' }}
        style={styles.banner}
      />

      <Text style={styles.slogan}>
        O melhor pastel é aqui!
      </Text>

      <Text style={styles.titulo}>
        Destaques
      </Text>

      <View style={styles.lista}>
        {produtos.map(item => (
          <CardProduto
            key={item.id}
            produto={item}
          />
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#F8F0D0'
  },

  logo:{
    width:200,
    height:100,
    alignSelf:'center',
    resizeMode:'contain',
    marginTop:20
  },

  banner:{
    width:'100%',
    height:200
  },

  slogan:{
    textAlign:'center',
    marginTop:10,
    fontSize:16
  },

  titulo:{
    fontSize:22,
    fontWeight:'bold',
    margin:15
  },

  lista:{
    flexDirection:'row',
    flexWrap:'wrap',
    justifyContent:'space-around'
  }
});