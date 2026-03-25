import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

type SplashScreenProps = {
  onFinish: () => void;
  durationMs?: number;
};

const SplashScreen = ({ onFinish, durationMs = 1700 }: SplashScreenProps) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
    ]).start();

    const timeout = setTimeout(() => {
      onFinish();
    }, durationMs);

    return () => clearTimeout(timeout);
  }, [durationMs, onFinish, opacity, scale]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoCircle, { opacity, transform: [{ scale }] }]}>
        <Text style={styles.logoText}>UC</Text>
      </Animated.View>
      <Text style={styles.brand}>UrbanCart</Text>
      <Text style={styles.tagline}>Shop smart, live easy.</Text>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172B',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#1E90FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 1,
  },
  brand: {
    marginTop: 22,
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  tagline: {
    marginTop: 8,
    color: '#CBD5E1',
    fontSize: 14,
    fontWeight: '500',
  },
});
