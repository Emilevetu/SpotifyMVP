import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

export const SongItem = ({ 
  song, 
  isSelected, 
  isInSelectionMode, 
  isSongSelected, 
  onLongPress, 
  onToggleSelection 
}) => {
  const handlePress = () => {
    if (isInSelectionMode && onToggleSelection) {
      onToggleSelection();
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.container, isSelected && styles.selectedContainer]}
      onLongPress={() => !isInSelectionMode && onLongPress && onLongPress(song)}
      onPress={handlePress}
      delayLongPress={300}
      activeOpacity={isInSelectionMode ? 0.7 : 1}
    >
      {/* Rond de sélection */}
      {isInSelectionMode && (
        <TouchableOpacity 
          style={styles.selectionCircle}
          onPress={onToggleSelection}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons 
            name={isSongSelected ? "checkmark-circle" : "ellipse-outline"} 
            size={24} 
            color={isSongSelected ? colors.primary : colors.textSecondary} 
          />
        </TouchableOpacity>
      )}
      
      <View style={[styles.cover, { backgroundColor: song.coverColor }]} />
      
      <View style={styles.info}>
        <Text 
          style={[styles.title, isSelected && styles.selectedTitle]} 
          numberOfLines={1}
        >
          {song.title}
        </Text>
        <View style={styles.artistRow}>
          <Text style={styles.artist} numberOfLines={1}>
            {song.artist}
          </Text>
          {song.explicit && (
            <View style={[styles.explicitBadge, { marginLeft: 6 }]}>
              <Text style={styles.explicitText}>E</Text>
            </View>
          )}
          {song.video && (
            <View style={[styles.videoBadge, { marginLeft: 6 }]}>
              <Ionicons name="videocam" size={8} color={colors.text} />
            </View>
          )}
        </View>
      </View>
      
      <View style={styles.rightSection}>
        {song.downloaded && (
          <Ionicons 
            name="download" 
            size={16} 
            color={colors.primary} 
            style={{ marginRight: 12 }} 
          />
        )}
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="ellipsis-horizontal" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.background,
  },
  selectionCircle: {
    marginRight: 12,
    padding: 4,
  },
  selectedContainer: {
    backgroundColor: colors.selected,
  },
  cover: {
    width: 56,
    height: 56,
    borderRadius: 4,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    marginBottom: 4,
  },
  selectedTitle: {
    color: colors.text,
  },
  artistRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  artist: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  explicitBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  explicitText: {
    color: colors.text,
    fontSize: 10,
    fontWeight: 'bold',
  },
  videoBadge: {
    width: 16,
    height: 16,
    borderRadius: 2,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuButton: {
    padding: 4,
  },
});

