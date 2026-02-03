import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

export const Header = ({ selectionMode, onSelect, onCloseSelection, onSortPress, showBackButton = true }) => {
  return (
    <View style={styles.container}>
      {showBackButton && (
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
      )}
      
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={16} color={colors.textSecondary} />
        <Text style={styles.searchText}>Find in Liked Songs</Text>
      </View>
      
      {!selectionMode && onSortPress && (
        <TouchableOpacity style={styles.sortButton} onPress={onSortPress}>
          <Ionicons name="swap-vertical" size={20} color={colors.text} />
        </TouchableOpacity>
      )}
      
      {onSelect && !selectionMode && (
        <TouchableOpacity style={styles.selectButton} onPress={onSelect}>
          <Text style={styles.selectText}>Select</Text>
        </TouchableOpacity>
      )}
      {selectionMode && onCloseSelection && (
        <TouchableOpacity style={styles.closeButton} onPress={onCloseSelection}>
          <Ionicons name="close" size={20} color={colors.text} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.headerDark,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.searchBar,
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginLeft: 8,
    marginRight: 4,
    maxWidth: '60%', // Raccourcir encore plus la barre de recherche
  },
  searchText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  sortButton: {
    padding: 8,
    marginRight: 4,
  },
  selectButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.textSecondary,
    backgroundColor: 'transparent',
    marginLeft: 4,
  },
  selectText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.textSecondary,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
  },
});

