import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function PedidosScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Meus Pedidos
      </Text>

      <View style={styles.card}>
        <Text>Pedido #1257</Text>
        <Text>1x Pastel de Carne</Text>
        <Text>1x Pastel de Queijo</Text>
        <Text style={styles.total}>
          Total R$32,00
        </Text>
      </View>

      <View style={styles.card}>
        <Text>Pedido #1245</Text>
        <Text>2x Pastel de Frango</Text>
        <Text>1x Caldo de Cana</Text>
        <Text style={styles.total}>
          Total R$50,00
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#F8F0D0',
    padding:15
  },

  titulo:{
    fontSize:24,
    fontWeight:'bold',
    marginBottom:20
  },

  card:{
    backgroundColor:'#fff',
    padding:15,
    marginBottom:15,
    borderRadius:10
  },

  total:{
    marginTop:10,
    fontWeight:'bold'
  }
});