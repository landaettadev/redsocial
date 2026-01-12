import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Heart, MessageCircle, Share2, Bookmark, MoreVertical, BadgeCheck } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import type { Post } from '@/constants/mockData';

interface PostCardProps {
  post: Post;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
  onSave?: () => void;
  onMenu?: () => void;
}

export function PostCard({ post, onLike, onComment, onShare, onSave, onMenu }: PostCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.userInfo} activeOpacity={0.7}>
          <Image source={{ uri: post.user.avatarUrl }} style={styles.avatar} />
          <View style={styles.userDetails}>
            <View style={styles.nameRow}>
              <Text style={styles.username}>{post.user.username}</Text>
              {post.user.isVerified && (
                <BadgeCheck size={16} color={Colors.accent} fill={Colors.accent} />
              )}
            </View>
            <Text style={styles.time}>{post.createdAt}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={onMenu} style={styles.menuButton} activeOpacity={0.7}>
          <MoreVertical size={20} color={Colors.primaryText} />
        </TouchableOpacity>
      </View>

      <Image source={{ uri: post.mediaUrl }} style={styles.media} resizeMode="cover" />

      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={onLike} style={styles.actionButton} activeOpacity={0.7}>
            <Heart
              size={24}
              color={post.isLiked ? Colors.error : Colors.primaryText}
              fill={post.isLiked ? Colors.error : 'transparent'}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={onComment} style={styles.actionButton} activeOpacity={0.7}>
            <MessageCircle size={24} color={Colors.primaryText} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onShare} style={styles.actionButton} activeOpacity={0.7}>
            <Share2 size={24} color={Colors.primaryText} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={onSave} activeOpacity={0.7}>
          <Bookmark size={24} color={Colors.primaryText} />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.likes}>{post.likesCount.toLocaleString()} likes</Text>
        {post.caption && (
          <Text style={styles.caption} numberOfLines={2}>
            <Text style={styles.captionUsername}>{post.user.username} </Text>
            {post.caption}
          </Text>
        )}
        {post.commentsCount > 0 && (
          <TouchableOpacity onPress={onComment} activeOpacity={0.7}>
            <Text style={styles.viewComments}>
              View all {post.commentsCount} comments
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    marginBottom: Spacing.sm,
    ...Shadows.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
  },
  userDetails: {
    marginLeft: Spacing.sm,
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  username: {
    ...Typography.bodyBold,
    color: Colors.primaryText,
  },
  time: {
    ...Typography.small,
    color: Colors.secondaryText,
  },
  menuButton: {
    padding: Spacing.xs,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  media: {
    width: '100%',
    aspectRatio: 4 / 5,
    backgroundColor: Colors.background,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  actionButton: {
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -Spacing.sm,
  },
  footer: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  likes: {
    ...Typography.bodyBold,
    color: Colors.primaryText,
    marginBottom: Spacing.xs,
  },
  caption: {
    ...Typography.body,
    color: Colors.primaryText,
    marginBottom: Spacing.xs,
  },
  captionUsername: {
    ...Typography.bodyBold,
  },
  viewComments: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
});
