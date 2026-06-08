import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function PerfilScreen() {

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Meu Perfil
      </Text>

      <Image
        source={{
          uri:'https://cdn-icons-png.flaticon.com/512/149/149071.png'
        }}
        style={styles.foto}
      />

      <Text style={styles.nome}>
        Paloma Esteves
      </Text>

      <Text style={styles.email}>
        paloma@email.com
      </Text>

      <TouchableOpacity style={styles.botao}>
        <Text>Meus Dados</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao}>
        <Text>Meus Pedidos</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao}>
        <Text>Meus Endereços</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao}>
        <Text>Ajuda e Suporte</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#F8F0D0',
    alignItems:'center',
    paddingTop:40
  },

  titulo:{
    fontSize:26,
    fontWeight:'bold'
  },

  foto:{
    width:120,
    height:120,
    marginVertical:20
  },

  nome:{
    fontSize:20,
    fontWeight:'bold'
  },

  email:{
    marginBottom:20
  },

  botao:{
    width:'85%',
    backgroundColor:'#fff',
    padding:15,
    marginBottom:10
  }
});