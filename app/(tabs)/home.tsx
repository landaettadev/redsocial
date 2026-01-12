import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell } from 'lucide-react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { StoryBubble } from '@/components/StoryBubble';
import { PostCard } from '@/components/PostCard';
import { EmptyState } from '@/components/EmptyState';
import { SkeletonList } from '@/components/SkeletonLoader';
import { MOCK_STORIES, MOCK_POSTS } from '@/constants/mockData';

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [stories, setStories] = useState(MOCK_STORIES);
  const [selectedStory, setSelectedStory] = useState<any>(null);
  const [showComments, setShowComments] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const handleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likesCount: post.isLiked ? post.likesCount - 1 : post.likesCount + 1,
            }
          : post
      )
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.logo}>ProGram</Text>
        <TouchableOpacity style={styles.notificationButton} activeOpacity={0.7}>
          <Bell size={24} color={Colors.primaryText} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>3</Text>
          </View>
        </TouchableOpacity>
      </View>

      {loading ? (
        <FlatList
          data={[1, 2, 3]}
          keyExtractor={(item) => item.toString()}
          renderItem={() => <SkeletonList count={1} type="post" />}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={
            <View style={styles.storiesContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.storiesContent}>
                  {stories.map((story) => (
                    <StoryBubble
                      key={story.id}
                      story={story}
                      onPress={() => setSelectedStory(story)}
                    />
                  ))}
                </View>
              </ScrollView>
            </View>
          }
          renderItem={({ item }) => (
            <PostCard
              post={item}
              onLike={() => handleLike(item.id)}
              onComment={() => setShowComments(true)}
              onShare={() => console.log('Share', item.id)}
              onSave={() => console.log('Save', item.id)}
              onMenu={() => console.log('Menu', item.id)}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              title="No posts yet"
              description="Follow some creators to see their posts"
              actionLabel="Explore"
            />
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={Colors.accent}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}

      <Modal
        visible={!!selectedStory}
        animationType="fade"
        transparent={false}
        onRequestClose={() => setSelectedStory(null)}
      >
        {selectedStory && (
          <TouchableOpacity
            style={styles.storyViewer}
            activeOpacity={1}
            onPress={() => setSelectedStory(null)}
          >
            <Text style={styles.storyText}>Story Viewer</Text>
            <Text style={styles.storySubtext}>Tap to close</Text>
          </TouchableOpacity>
        )}
      </Modal>

      <Modal
        visible={showComments}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowComments(false)}
      >
        <View style={styles.bottomSheet}>
          <View style={styles.bottomSheetContent}>
            <View style={styles.bottomSheetHandle} />
            <Text style={styles.bottomSheetTitle}>Comments</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowComments(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  logo: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.accent,
  },
  notificationButton: {
    padding: Spacing.xs,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: Spacing.xs,
    right: Spacing.xs,
    backgroundColor: Colors.error,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    ...Typography.small,
    fontSize: 10,
    color: Colors.surface,
    fontWeight: '700',
  },
  storiesContainer: {
    backgroundColor: Colors.surface,
    paddingVertical: Spacing.md,
    marginBottom: Spacing.sm,
  },
  storiesContent: {
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
  },
  storyViewer: {
    flex: 1,
    backgroundColor: Colors.primaryText,
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyText: {
    ...Typography.h2,
    color: Colors.surface,
  },
  storySubtext: {
    ...Typography.body,
    color: Colors.surface,
    marginTop: Spacing.md,
  },
  bottomSheet: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: Colors.overlay,
  },
  bottomSheetContent: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: Spacing.lg,
    minHeight: 400,
  },
  bottomSheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  bottomSheetTitle: {
    ...Typography.h3,
    color: Colors.primaryText,
    marginBottom: Spacing.md,
  },
  closeButton: {
    padding: Spacing.md,
    alignItems: 'center',
  },
  closeButtonText: {
    ...Typography.bodyBold,
    color: Colors.accent,
  },
});
