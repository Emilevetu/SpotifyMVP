import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Header } from '../components/Header';
import { PlaylistHeader } from '../components/PlaylistHeader';
import { AddSongsButton } from '../components/AddSongsButton';
import { SongItem } from '../components/SongItem';
import { SongContextMenu } from '../components/SongContextMenu';
import { SortMenu } from '../components/SortMenu';
import { BottomNavigation } from '../components/BottomNavigation';
import { NowPlayingBar } from '../components/NowPlayingBar';
import { AddToPlaylist } from './AddToPlaylist';
import { colors } from '../constants/colors';
import { mockSongs, playlistInfo } from '../data/mockSongs';

export const LikedSongs = () => {
  const [contextMenuVisible, setContextMenuVisible] = useState(false);
  const [selectedSongForMenu, setSelectedSongForMenu] = useState(null);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedSongs, setSelectedSongs] = useState(new Set());
  const [showAddToPlaylist, setShowAddToPlaylist] = useState(false);
  const [sortMenuVisible, setSortMenuVisible] = useState(false);
  const selectedSong = mockSongs.find(song => song.selected);
  
  const handleLongPress = (song) => {
    if (!selectionMode) {
      setSelectedSongForMenu(song);
      setContextMenuVisible(true);
    }
  };

  const handleCloseMenu = () => {
    setContextMenuVisible(false);
    setSelectedSongForMenu(null);
  };

  const handleMenuSelect = (optionId) => {
    if (optionId === 'select' && selectedSongForMenu) {
      // Activer le mode sélection et sélectionner la chanson
      setSelectionMode(true);
      setSelectedSongs(new Set([selectedSongForMenu.id]));
      setContextMenuVisible(false);
      setSelectedSongForMenu(null);
    } else {
      // Autres actions visuelles uniquement pour l'instant
      console.log(`Selected option: ${optionId} for song: ${selectedSongForMenu?.title}`);
    }
  };

  const handleToggleSelection = (songId) => {
    const newSelectedSongs = new Set(selectedSongs);
    if (newSelectedSongs.has(songId)) {
      newSelectedSongs.delete(songId);
    } else {
      newSelectedSongs.add(songId);
    }
    setSelectedSongs(newSelectedSongs);
  };

  const handleDelete = () => {
    // Sortir du mode sélection sans action
    setSelectionMode(false);
    setSelectedSongs(new Set());
  };

  const handleSelectButton = () => {
    // Activer le mode sélection sans sélectionner de chanson spécifique
    setSelectionMode(true);
    setSelectedSongs(new Set());
  };

  const handleAddToPlaylist = () => {
    setShowAddToPlaylist(true);
  };

  const handleCloseAddToPlaylist = () => {
    setShowAddToPlaylist(false);
  };

  const handleDoneAddToPlaylist = (selectedPlaylists) => {
    // Simuler l'ajout des chansons aux playlists sélectionnées
    console.log('Adding songs to playlists:', Array.from(selectedPlaylists));
    setShowAddToPlaylist(false);
    // Optionnel : sortir du mode sélection après l'ajout
    // setSelectionMode(false);
    // setSelectedSongs(new Set());
  };

  const handleSortPress = () => {
    setSortMenuVisible(true);
  };

  const handleCloseSortMenu = () => {
    setSortMenuVisible(false);
  };

  if (showAddToPlaylist) {
    return (
      <AddToPlaylist
        onClose={handleCloseAddToPlaylist}
        onDone={handleDoneAddToPlaylist}
      />
    );
  }
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <Header 
        selectionMode={selectionMode}
        onSelect={!selectionMode ? handleSelectButton : undefined}
        onCloseSelection={handleDelete}
        onSortPress={handleSortPress}
      />
      
      <PlaylistHeader 
        title={playlistInfo.title}
        songCount={playlistInfo.songCount}
        downloaded={playlistInfo.downloaded}
      />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <AddSongsButton />
        
        {mockSongs.map((song) => (
          <SongItem 
            key={song.id} 
            song={song} 
            isSelected={song.selected}
            isInSelectionMode={selectionMode}
            isSongSelected={selectedSongs.has(song.id)}
            onLongPress={handleLongPress}
            onToggleSelection={() => handleToggleSelection(song.id)}
          />
        ))}
      </ScrollView>
      
      {selectedSong && <NowPlayingBar song={selectedSong} />}
      
      <BottomNavigation 
        selectionMode={selectionMode}
        onDelete={handleDelete}
        onAddToPlaylist={handleAddToPlaylist}
      />
      
      <SongContextMenu
        visible={contextMenuVisible}
        song={selectedSongForMenu}
        onClose={handleCloseMenu}
        onSelect={handleMenuSelect}
      />
      
      <SortMenu
        visible={sortMenuVisible}
        onClose={handleCloseSortMenu}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
});

