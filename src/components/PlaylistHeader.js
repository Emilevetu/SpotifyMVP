import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

export const PlaylistHeader = ({ title, songCount, downloaded }) => {
  return (
    <View style={styles.container}>
      {/* Ligne 1 et 2: Titre et nombre de chansons */}
      <View style={styles.titleSection}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.songCount}>{songCount} songs</Text>
      </View>
      
      {/* Ligne 3: Cover + badge téléchargement à gauche, shuffle + play à droite */}
      <View style={styles.actionsRow}>
        <View style={styles.coverContainer}>
          <View style={styles.cover}>
            <Ionicons name="heart" size={32} color={colors.text} />
          </View>
          {downloaded && (
            <View style={styles.downloadBadge}>
              <Ionicons name="download" size={12} color={colors.background} />
            </View>
          )}
        </View>
        
        <View style={styles.spacer} />
        
        <View style={styles.rightSection}>
          <TouchableOpacity style={styles.shuffleButton}>
            <Ionicons name="shuffle" size={24} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.playButton}>
            <Ionicons name="play" size={28} color={colors.background} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.background,
  },
  titleSection: {
    marginBottom: 16,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  songCount: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coverContainer: {
    position: 'relative',
  },
  cover: {
    width: 64,
    height: 64,
    borderRadius: 4,
    backgroundColor: '#8B5CF6', // Gradient purple comme dans l'image
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spacer: {
    flex: 1,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shuffleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

