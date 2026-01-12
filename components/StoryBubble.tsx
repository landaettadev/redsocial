import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '@/constants/theme';
import type { Story } from '@/constants/mockData';

interface StoryBubbleProps {
  story: Story;
  onPress: () => void;
}

export function StoryBubble({ story, onPress }: StoryBubbleProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.ring, story.hasViewed && styles.viewedRing]}>
        <Image source={{ uri: story.user.avatarUrl }} style={styles.avatar} />
      </View>
      <Text style={styles.username} numberOfLines={1}>
        {story.user.username}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  ring: {
    width: 72,
    height: 72,
    borderRadius: BorderRadius.full,
    padding: 3,
    borderWidth: 2,
    borderColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewedRing: {
    borderColor: Colors.border,
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  username: {
    ...Typography.small,
    color: Colors.primaryText,
    marginTop: Spacing.xs,
    maxWidth: 72,
  },
});
