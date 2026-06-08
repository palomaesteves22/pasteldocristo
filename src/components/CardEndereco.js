import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function CardEndereco({
  endereco
}) {
  return (
    <View style={styles.card}>

      <Text style={styles.tipo}>
        {endereco.tipo}
      </Text>

      <Text>
        {endereco.rua}
      </Text>

      <Text>
        {endereco.cidade}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  card:{
    backgroundColor:'#fff',
    padding:15,
    borderRadius:10,
    marginBottom:15
  },

  tipo:{
    fontWeight:'bold',
    color:'#F9A825',
    marginBottom:5
  }
});