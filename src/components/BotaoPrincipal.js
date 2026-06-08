import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet
} from 'react-native';

export default function BotaoPrincipal({
  titulo,
  onPress
}) {
  return (
    <TouchableOpacity
      style={styles.botao}
      onPress={onPress}
    >
      <Text style={styles.texto}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#F9A825',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 10
  },

  texto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  }
});