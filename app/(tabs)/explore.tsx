import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search } from 'lucide-react-native';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/theme';
import { FilterChip } from '@/components/FilterChip';
import { EmptyState } from '@/components/EmptyState';
import { MOCK_POSTS } from '@/constants/mockData';

const FILTERS = ['Trending', 'Visual Arts', 'Fitness', 'Music', 'Coaching'];

export default function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Trending');
  const [posts] = useState(MOCK_POSTS);
  const [selectedPost, setSelectedPost] = useState<any>(null);

  const filteredPosts = posts.filter((post) =>
    post.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.user.displayName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const numColumns = 3;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color={Colors.secondaryText} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search users, tags, categories, city..."
            placeholderTextColor={Colors.secondaryText}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <View style={styles.filtersContainer}>
        <FlatList
          horizontal
          data={FILTERS}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <FilterChip
              label={item}
              selected={selectedFilter === item}
              onPress={() => setSelectedFilter(item)}
            />
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersList}
          ItemSeparatorComponent={() => <View style={{ width: Spacing.sm }} />}
        />
      </View>

      {filteredPosts.length === 0 ? (
        <EmptyState
          title="No results found"
          description="Try a different search term or filter"
        />
      ) : (
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={[
                styles.gridItem,
                { marginRight: (index + 1) % numColumns !== 0 ? 2 : 0 },
              ]}
              onPress={() => setSelectedPost(item)}
              activeOpacity={0.9}
            >
              <Image source={{ uri: item.mediaUrl }} style={styles.thumbnail} />
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.grid}
        />
      )}

      <Modal
        visible={!!selectedPost}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setSelectedPost(null)}
      >
        {selectedPost && (
          <View style={styles.modal}>
            <TouchableOpacity
              style={styles.modalOverlay}
              activeOpacity={1}
              onPress={() => setSelectedPost(null)}
            />
            <View style={styles.modalContent}>
              <Image
                source={{ uri: selectedPost.mediaUrl }}
                style={styles.modalImage}
                resizeMode="contain"
              />
              <View style={styles.modalFooter}>
                <Text style={styles.modalCaption}>{selectedPost.caption}</Text>
                <TouchableOpacity
                  style={styles.modalCloseButton}
                  onPress={() => setSelectedPost(null)}
                >
                  <Text style={styles.modalCloseText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    minHeight: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: Spacing.sm,
    ...Typography.body,
    color: Colors.primaryText,
  },
  filtersContainer: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginBottom: 2,
  },
  filtersList: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  grid: {
    padding: 2,
  },
  gridItem: {
    flex: 1,
    aspectRatio: 1,
    marginBottom: 2,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.border,
  },
  modal: {
    flex: 1,
  },
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.overlay,
  },
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    margin: Spacing.lg,
  },
  modalImage: {
    width: '100%',
    aspectRatio: 4 / 5,
    borderRadius: BorderRadius.lg,
  },
  modalFooter: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginTop: Spacing.md,
  },
  modalCaption: {
    ...Typography.body,
    color: Colors.primaryText,
    marginBottom: Spacing.md,
  },
  modalCloseButton: {
    padding: Spacing.sm,
    alignItems: 'center',
  },
  modalCloseText: {
    ...Typography.bodyBold,
    color: Colors.accent,
  },
});
