import React from 'react';

import {
  View,
  TextInput,
  StyleSheet
} from 'react-native';

export default function BarraPesquisa() {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Buscar produto..."
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    margin:15
  },

  input:{
    backgroundColor:'#fff',
    padding:12,
    borderRadius:8
  }
});