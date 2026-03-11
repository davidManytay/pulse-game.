import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, StatusBar, SafeAreaView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  useFonts,
  Orbitron_400Regular,
  Orbitron_700Bold,
  Orbitron_900Black,
} from '@expo-google-fonts/orbitron';
import * as SplashScreen from 'expo-splash-screen';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

SplashScreen.preventAutoHideAsync();

import HomeScreen from './app/screens/HomeScreen';
import GameScreen from './app/screens/GameScreen';
import GameOverScreen from './app/screens/GameOverScreen';
import { COLORS } from './app/styles/theme';

const HIGH_SCORE_KEY = '@pulse_high_score';

// Cyberpunk/Pulse aesthetic music (Synthwave/Chiptune)
const AUDIO_URLS = {
  MENU: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Equatorial%20Complex.mp3', // Atmospheric synth
  GAME: 'https://opengameart.org/sites/default/files/Synth%20Wave.mp3', // High-energy synthwave
  GAME_OVER: 'https://patrickdearteaga.com/audio/8-bit-Retro.mp3', // Retro 8-bit
};

const SFX_URLS = {
  LOSS: 'https://assets.mixkit.co/sfx/preview/mixkit-arcade-retro-game-over-213.mp3',
};

export default function App() {
  const [screen, setScreen] = useState('home'); 
  const [lastScore, setLastScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isNewHigh, setIsNewHigh] = useState(false);
  const [gameKey, setGameKey] = useState(0); 
  const [isMuted, setIsMuted] = useState(false);

  const [fontsLoaded, fontError] = useFonts({
    Orbitron_400Regular,
    Orbitron_700Bold,
    Orbitron_900Black,
  });

  // Background Music Player - using lower default volume
  const player = useAudioPlayer(isMuted ? null : AUDIO_URLS.MENU);
  
  // Dedicated SFX player for UI/Transition sounds
  const sfxPlayer = useAudioPlayer(isMuted ? null : SFX_URLS.LOSS);
  
  // Load high score from storage
  useEffect(() => {
    AsyncStorage.getItem(HIGH_SCORE_KEY).then((val) => {
      if (val !== null) setHighScore(parseInt(val, 10));
    });
  }, []);

  // Handle Music Switching
  useEffect(() => {
    if (isMuted) {
      player.pause();
      return;
    }

    let url = AUDIO_URLS.MENU;
    let shouldLoop = true;
    let volume = 0.25; // Lower menu volume

    if (screen === 'game') {
      url = AUDIO_URLS.GAME;
      volume = 0.35; // Lower game volume
    } else if (screen === 'gameover') {
      url = AUDIO_URLS.GAME_OVER;
      shouldLoop = false;
      volume = 0.35;
      
      // Play the loss SFX once when transitioning to gameover
      if (sfxPlayer) {
        sfxPlayer.volume = 0.45;
        sfxPlayer.seekTo(0);
        sfxPlayer.play();
      }
    }

    player.replace(url);
    player.loop = shouldLoop;
    player.volume = volume;
    player.play();
  }, [screen, isMuted]);

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  const handleGameOver = async (score) => {
    setLastScore(score);
    let newHigh = false;
    if (score > highScore) {
      setHighScore(score);
      setIsNewHigh(true);
      newHigh = true;
      await AsyncStorage.setItem(HIGH_SCORE_KEY, String(score));
    } else {
      setIsNewHigh(false);
    }
    setScreen('gameover');
  };

  const handleRestart = () => {
    setGameKey((k) => k + 1); // remount GameScreen fresh
    setScreen('game');
  };

  const handleHome = () => {
    setScreen('home');
  };

  const handleStart = () => {
    setGameKey((k) => k + 1);
    setScreen('game');
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {screen === 'home' && (
        <HomeScreen
          onStart={handleStart}
          highScore={highScore}
          isMuted={isMuted}
          onToggleMute={toggleMute}
        />
      )}

      {screen === 'game' && (
        <GameScreen key={gameKey} onGameOver={handleGameOver} />
      )}

      {screen === 'gameover' && (
        <GameOverScreen
          score={lastScore}
          highScore={highScore}
          isNewHigh={isNewHigh}
          onRestart={handleRestart}
          onHome={handleHome}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
});
