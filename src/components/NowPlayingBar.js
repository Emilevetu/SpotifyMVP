import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

export const NowPlayingBar = ({ song }) => {
  if (!song) return null;
  
  return (
    <View style={styles.container}>
      <View style={[styles.cover, { backgroundColor: song.coverColor }]} />
      
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {song.title} • {song.artist}
        </Text>
        <Text style={styles.device} numberOfLines={1}>
          MacBook Pro de Emile
        </Text>
      </View>
      
      <View style={styles.controls}>
        <TouchableOpacity style={[styles.controlButton, { marginRight: 12 }]}>
          <Ionicons name="desktop-outline" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.playButton}>
          <Ionicons name="play" size={16} color={colors.background} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.selected,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cover: {
    width: 48,
    height: 48,
    borderRadius: 4,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  device: {
    color: colors.primary,
    fontSize: 12,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    padding: 4,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

