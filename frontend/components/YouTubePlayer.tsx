
import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Linking } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import { Ionicons } from '@expo/vector-icons';

interface YouTubePlayerProps {
  videoId: string;
}

const YouTubePlayer = ({ videoId }: YouTubePlayerProps) => {
  const getYouTubeId = (url: string): string | null => {
    if (!url) return null;
    if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;
    const vIdMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
    if (vIdMatch) return vIdMatch[1];
    const shortIdMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
    if (shortIdMatch) return shortIdMatch[1];
    const embedMatch = url.match(/embed\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) return embedMatch[1];
    return null;
  };

  const ytId = getYouTubeId(videoId);
  if (!ytId) return null;
  const youtubeUrl = `https://www.youtube.com/watch?v=${ytId}`;

  return (
    <View style={styles.container}>
      <View style={styles.videoCard}>
        <YoutubePlayer
          height={220}
          play={false}
          videoId={ytId}
          onError={(error: string) => console.log('YouTube error:', error)}
        />
      </View>
      <TouchableOpacity
        style={styles.openButton}
        onPress={() => Linking.openURL(youtubeUrl)}
        activeOpacity={0.7}
      >
        <Ionicons name="logo-youtube" size={20} color="#FF0000" />
        <Text style={styles.openButtonText}>Open in YouTube</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  videoCard: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#000',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  openButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignSelf: 'center',
  },
  openButtonText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
});

export default YouTubePlayer;
