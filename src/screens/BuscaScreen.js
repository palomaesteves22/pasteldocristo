import React from 'react';

import {
  View,
  ScrollView,
  StyleSheet
} from 'react-native';

import BarraPesquisa from '../components/BarraPesquisa';
import CardProduto from '../components/Cardproduto';

import produtos from '../data/produtos';

export default function BuscaScreen() {
  return (
    <ScrollView style={styles.container}>

      <BarraPesquisa />

      {produtos.map(item => (
        <CardProduto
          key={item.id}
          produto={item}
        />
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#F8F0D0'
  }
});