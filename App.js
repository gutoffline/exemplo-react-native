import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Pressable, Text, StatusBar } from 'react-native';
import { Audio } from 'expo-av';

export default function App() {
  const soundRef = useRef(null);

  useEffect(() => {
    // Libera o som da memória quando o app fechar
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  async function tocarSom() {
    try {
      // Se já existir um som carregado, descarrega antes de tocar de novo
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
      }
      const { sound } = await Audio.Sound.createAsync(
        require('./assets/beep.wav')
      );
      soundRef.current = sound;
      await sound.playAsync();
    } catch (erro) {
      console.log('Erro ao tocar o som:', erro);
    }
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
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
