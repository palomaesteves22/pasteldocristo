import React from 'react';

import {
  TouchableOpacity,
  Text,
  StyleSheet
} from 'react-native';

export default function CardCategoria({
  categoria
}) {
  return (
    <TouchableOpacity style={styles.card}>
      <Text style={styles.nome}>
        {categoria.nome}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card:{
    backgroundColor:'#FFF',
    padding:15,
    borderRadius:10,
    marginBottom:10,
    elevation:3
  },

  nome:{
    fontSize:16,
    fontWeight:'bold'
  }
});