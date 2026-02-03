import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

const mockPlaylists = [
  {
    id: 'liked',
    name: 'Liked Songs',
    songCount: 1988,
    downloaded: true,
    coverColor: '#8B5CF6',
    icon: 'heart',
  },
  {
    id: '1',
    name: 'Chillance max',
    songCount: 106,
    downloaded: false,
    coverColor: '#FF6B6B',
  },
  {
    id: '2',
    name: 'Plaisir',
    songCount: 21,
    downloaded: true,
    coverColor: '#4ECDC4',
  },
  {
    id: '3',
    name: 'Fuck Maggy',
    songCount: 14,
    downloaded: false,
    coverColor: '#95E1D3',
  },
  {
    id: '4',
    name: 'Aly',
    songCount: 2,
    downloaded: false,
    coverColor: '#F38181',
  },
  {
    id: '5',
    name: 'Smooth',
    songCount: 20,
    downloaded: true,
    coverColor: '#AA96DA',
  },
  {
    id: '6',
    name: 'Ski',
    songCount: 13,
    downloaded: false,
    coverColor: '#FCBAD3',
  },
  {
    id: '7',
    name: 'Kiff',
    songCount: 9,
    downloaded: false,
    coverColor: '#FFD93D',
  },
];

export const AddToPlaylist = ({ onClose, onDone }) => {
  const [selectedPlaylists, setSelectedPlaylists] = useState(new Set(['liked']));

  const handleTogglePlaylist = (playlistId) => {
    const newSelected = new Set(selectedPlaylists);
    if (newSelected.has(playlistId)) {
      newSelected.delete(playlistId);
    } else {
      newSelected.add(playlistId);
    }
    setSelectedPlaylists(newSelected);
  };

  const handleDone = () => {
    if (onDone) {
      onDone(selectedPlaylists);
    }
    if (onClose) {
      onClose();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add to playlist</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* New Playlist Button */}
        <TouchableOpacity style={styles.newPlaylistButton}>
          <Text style={styles.newPlaylistText}>New playlist</Text>
        </TouchableOpacity>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={16} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Find playlist"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        {/* Saved In Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Saved in</Text>
          {mockPlaylists
            .filter((p) => p.id === 'liked')
            .map((playlist) => (
              <PlaylistItem
                key={playlist.id}
                playlist={playlist}
                isSelected={selectedPlaylists.has(playlist.id)}
                onToggle={() => handleTogglePlaylist(playlist.id)}
              />
            ))}
        </View>

        {/* Recently Updated Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="swap-vertical-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.sectionTitle}>Recently updated</Text>
          </View>
          {mockPlaylists
            .filter((p) => p.id !== 'liked')
            .map((playlist) => (
              <PlaylistItem
                key={playlist.id}
                playlist={playlist}
                isSelected={selectedPlaylists.has(playlist.id)}
                onToggle={() => handleTogglePlaylist(playlist.id)}
              />
            ))}
        </View>
      </ScrollView>

      {/* Done Button */}
      <View style={styles.doneContainer}>
        <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const PlaylistItem = ({ playlist, isSelected, onToggle }) => {
  return (
    <TouchableOpacity style={styles.playlistItem} onPress={onToggle}>
      <View style={[styles.playlistCover, { backgroundColor: playlist.coverColor }]}>
        {playlist.icon ? (
          <Ionicons name={playlist.icon} size={32} color={colors.text} />
        ) : (
          <View style={styles.collageContainer}>
            <View style={[styles.collageItem, { backgroundColor: '#FF6B6B' }]} />
            <View style={[styles.collageItem, { backgroundColor: '#4ECDC4' }]} />
            <View style={[styles.collageItem, { backgroundColor: '#95E1D3' }]} />
            <View style={[styles.collageItem, { backgroundColor: '#F38181' }]} />
          </View>
        )}
      </View>
      <View style={styles.playlistInfo}>
        <Text style={styles.playlistName}>{playlist.name}</Text>
        <View style={styles.playlistMeta}>
          {playlist.downloaded && (
            <Ionicons name="download" size={12} color={colors.primary} style={styles.metaIcon} />
          )}
          <Text style={[styles.playlistCount, playlist.downloaded && styles.downloadedText]}>
            {playlist.downloaded ? '↓ ' : ''}
            {playlist.songCount} songs
          </Text>
        </View>
      </View>
      <TouchableOpacity onPress={onToggle} style={styles.selectionCircle}>
        <Ionicons
          name={isSelected ? 'checkmark-circle' : 'ellipse-outline'}
          size={24}
          color={isSelected ? colors.primary : colors.textSecondary}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.headerDark,
  },
  cancelButton: {
    padding: 8,
  },
  cancelText: {
    color: colors.text,
    fontSize: 16,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 60,
  },
  scrollView: {
    flex: 1,
  },
  newPlaylistButton: {
    backgroundColor: colors.text,
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 32,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  newPlaylistText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: '700',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.searchBar,
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
    marginLeft: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginLeft: 8,
  },
  playlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  playlistCover: {
    width: 56,
    height: 56,
    borderRadius: 4,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  collageContainer: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  collageItem: {
    width: '50%',
    height: '50%',
  },
  playlistInfo: {
    flex: 1,
  },
  playlistName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  playlistMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaIcon: {
    marginRight: 4,
  },
  playlistCount: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  downloadedText: {
    color: colors.primary,
  },
  selectionCircle: {
    padding: 4,
  },
  doneContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  doneButton: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: 'center',
  },
  doneText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: '700',
  },
});

