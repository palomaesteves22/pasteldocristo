import React, { useState } from 'react';

import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Image,
  ImageBackground
} from 'react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <ImageBackground
      source={{ uri: 'https://via.placeholder.com/800x600?text=Fundo+Login' }}
      style={styles.container}
    >
      <Image
        source={{ uri: 'https://via.placeholder.com/220?text=Logo' }}
        style={styles.logo}
      />

      <TextInput
        placeholder="E-mail"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.textoBotao}>
          ENTRAR
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.cadastro}>
          Criar Conta
        </Text>
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },

  logo:{
    width:220,
    height:220,
    resizeMode:'contain',
    marginBottom:20
  },

  input:{
    width:'80%',
    backgroundColor:'#F6E8B1',
    marginBottom:15,
    padding:12
  },

  botao:{
    backgroundColor:'#F9A825',
    width:'80%',
    padding:15,
    alignItems:'center'
  },

  textoBotao:{
    color:'#fff',
    fontWeight:'bold'
  },

  cadastro:{
    marginTop:20,
    color:'#000'
  }
});