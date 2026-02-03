import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const menuOptions = [
  { id: 'select', label: 'Select', icon: 'ellipse-outline' },
  { id: 'share', label: 'Share', icon: 'share-outline' },
  { id: 'addToQueue', label: 'Add to Queue', icon: 'list-outline' },
  { id: 'goToAlbum', label: 'Go to album', icon: 'albums-outline' },
  { id: 'goToArtist', label: 'Go to artist', icon: 'person-outline' },
];

export const SongContextMenu = ({ visible, song, onClose, onSelect }) => {
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const menuSlideAnim = useRef(new Animated.Value(100)).current;

  useEffect(() => {
    if (visible) {
      // Animation d'entrée : grossissement de la chanson + fade in
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 50,
          friction: 7,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(menuSlideAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 50,
          friction: 8,
        }),
      ]).start();
    } else {
      // Reset pour la prochaine ouverture
      scaleAnim.setValue(0.8);
      opacityAnim.setValue(0);
      menuSlideAnim.setValue(100);
    }
  }, [visible]);

  const handleOptionPress = (optionId) => {
    // Animation de sortie
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(menuSlideAnim, {
        toValue: 100,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
      if (onSelect) {
        onSelect(optionId);
      }
    });
  };

  if (!song) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          {/* Fond flouté/assombri */}
          <Animated.View
            style={[
              styles.backdrop,
              {
                opacity: opacityAnim,
              },
            ]}
          />

          {/* Conteneur pour chanson + menu collés */}
          <Animated.View
            style={[
              styles.contentContainer,
              {
                transform: [{ translateY: menuSlideAnim }],
                opacity: opacityAnim,
              },
            ]}
          >
            {/* Chanson agrandie */}
            <Animated.View
              style={[
                styles.songCard,
                {
                  transform: [{ scale: scaleAnim }],
                },
              ]}
            >
              <View style={[styles.cover, { backgroundColor: song.coverColor }]} />
              <View style={styles.songInfo}>
                <Text style={styles.songTitle} numberOfLines={1}>
                  {song.title}
                </Text>
                <Text style={styles.songArtist} numberOfLines={1}>
                  {song.artist}
                </Text>
              </View>
            </Animated.View>

            {/* Ligne de séparation */}
            <View style={styles.separator} />

            {/* Menu collé en dessous */}
            <View style={styles.menu}>
              {menuOptions.map((option, index) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.menuItem,
                    index < menuOptions.length - 1 && styles.menuItemBorder,
                  ]}
                  onPress={() => handleOptionPress(option.id)}
                >
                  <Ionicons
                    name={option.icon}
                    size={22}
                    color={colors.text}
                    style={styles.menuIcon}
                  />
                  <Text style={styles.menuText}>{option.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  contentContainer: {
    position: 'absolute',
    bottom: '20%',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  songCard: {
    width: SCREEN_WIDTH - 64,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16, // Tous les coins arrondis
    padding: 16,
    marginHorizontal: 32,
  },
  cover: {
    width: 64,
    height: 64,
    borderRadius: 4,
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  songArtist: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  separator: {
    width: SCREEN_WIDTH - 120, // Même largeur que le menu
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Ligne blanche semi-transparente
    alignSelf: 'center', // Centré
  },
  menu: {
    width: SCREEN_WIDTH - 120, // Largeur réduite pour moins d'espace à droite
    backgroundColor: colors.surface,
    borderRadius: 16, // Tous les coins arrondis
    overflow: 'hidden',
    marginTop: 8, // Petit espacement avec le titre
    alignSelf: 'center', // Centré
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: colors.surface,
    minWidth: '100%', // S'assurer que le contenu prend toute la largeur disponible
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuIcon: {
    marginRight: 16,
  },
  menuText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
});

