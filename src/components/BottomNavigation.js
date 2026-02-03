import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

export const BottomNavigation = ({ selectionMode, onDelete, onAddToPlaylist }) => {
  if (selectionMode) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.navItem} disabled>
          <Ionicons name="share-outline" size={24} color={colors.textSecondary} />
          <Text style={styles.navLabel}>Share</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={onAddToPlaylist}>
          <Ionicons name="add-circle-outline" size={24} color={colors.textSecondary} />
          <Text style={styles.navLabel}>Add to playlist</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} disabled>
          <Ionicons name="radio-outline" size={24} color={colors.textSecondary} />
          <Text style={styles.navLabel}>Create a radio</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={onDelete}>
          <Ionicons name="trash-outline" size={24} color={colors.textSecondary} />
          <Text style={styles.navLabel}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.navItem}>
        <Ionicons name="home-outline" size={24} color={colors.textSecondary} />
        <Text style={styles.navLabel}>Home</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.navItem}>
        <Ionicons name="search-outline" size={24} color={colors.textSecondary} />
        <Text style={styles.navLabel}>Search</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
        <Ionicons name="library-outline" size={24} color={colors.text} />
        <Text style={[styles.navLabel, styles.activeNavLabel]}>Your Library</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.navItem}>
        <Ionicons name="add-outline" size={24} color={colors.textSecondary} />
        <Text style={styles.navLabel}>Create</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 8,
    backgroundColor: colors.navBar,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
  },
  activeNavItem: {
    borderTopWidth: 2,
    borderTopColor: colors.primary,
    paddingTop: 6,
  },
  navLabel: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '500',
  },
  activeNavLabel: {
    color: colors.text,
  },
});

