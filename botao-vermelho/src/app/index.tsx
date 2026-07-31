import React from 'react';
import { StyleSheet, View, Pressable, Text, StatusBar } from 'react-native';
import { useAudioPlayer } from 'expo-audio';

const audioSource = require('../../assets/sounds/beep.mp3');

export default function Index() {
  const player = useAudioPlayer(audioSource);

  function tocarSom() {
    player.seekTo(0);
    player.play();
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Pressable
        style={({ pressed }) => [
          styles.botao,
          pressed && styles.botaoPressionado,
        ]}
        onPress={tocarSom}
      >
        <Text style={styles.texto}>TOCAR</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botao: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#e10600',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
  },
  botaoPressionado: {
    backgroundColor: '#a80500',
    transform: [{ scale: 0.96 }],
  },
  texto: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});