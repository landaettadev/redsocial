import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Modal,
  TextInput,
} from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BadgeCheck, Send } from 'lucide-react-native';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '@/constants/theme';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/Button';
import { MOCK_SERVICE_REQUESTS, MOCK_CONVERSATIONS } from '@/constants/mockData';

type Tab = 'requests' | 'messages';

export default function InboxScreen() {
  const [activeTab, setActiveTab] = useState<Tab>('requests');
  const [requests, setRequests] = useState(MOCK_SERVICE_REQUESTS);
  const [conversations] = useState(MOCK_CONVERSATIONS);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [messageText, setMessageText] = useState('');

  const pendingRequestsCount = requests.filter((r) => r.status === 'pending').length;

  const handleAcceptRequest = (requestId: string) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: 'accepted' } : req
      )
    );
  };

  const handleDeclineRequest = (requestId: string) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: 'declined' } : req
      )
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Inbox</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'requests' && styles.activeTab]}
          onPress={() => setActiveTab('requests')}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'requests' && styles.activeTabText,
            ]}
          >
            Requests
          </Text>
          {pendingRequestsCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{pendingRequestsCount}</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'messages' && styles.activeTab]}
          onPress={() => setActiveTab('messages')}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'messages' && styles.activeTabText,
            ]}
          >
            Messages
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'requests' ? (
        requests.length === 0 ? (
          <EmptyState
            title="No service requests"
            description="Your service requests will appear here"
          />
        ) : (
          <FlatList
            data={requests}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.requestCard}>
                <View style={styles.requestHeader}>
                  <Image
                    source={{ uri: item.requester.avatarUrl }}
                    style={styles.avatar}
                  />
                  <View style={styles.requestInfo}>
                    <View style={styles.nameRow}>
                      <Text style={styles.name}>{item.requester.displayName}</Text>
                      {item.requester.isVerified && (
                        <BadgeCheck size={16} color={Colors.accent} fill={Colors.accent} />
                      )}
                    </View>
                    <Text style={styles.time}>{item.createdAt}</Text>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      item.status === 'accepted' && styles.acceptedBadge,
                      item.status === 'declined' && styles.declinedBadge,
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </Text>
                  </View>
                </View>

                <Text style={styles.message}>{item.message}</Text>

                {item.status === 'pending' && (
                  <View style={styles.requestActions}>
                    <TouchableOpacity
                      style={styles.declineButton}
                      onPress={() => handleDeclineRequest(item.id)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.declineButtonText}>Decline</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.acceptButton}
                      onPress={() => handleAcceptRequest(item.id)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.acceptButtonText}>Accept</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            )}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )
      ) : conversations.length === 0 ? (
        <EmptyState
          title="No messages"
          description="Your conversations will appear here"
        />
      ) : (
        <FlatList
          data={conversations}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.conversationCard}
              onPress={() => setSelectedConversation(item)}
              activeOpacity={0.7}
            >
              <Image
                source={{ uri: item.participant.avatarUrl }}
                style={styles.avatar}
              />
              <View style={styles.conversationInfo}>
                <View style={styles.conversationHeader}>
                  <View style={styles.nameRow}>
                    <Text style={styles.name}>{item.participant.displayName}</Text>
                    {item.participant.isVerified && (
                      <BadgeCheck size={16} color={Colors.accent} fill={Colors.accent} />
                    )}
                  </View>
                  <Text style={styles.time}>{item.lastMessageAt}</Text>
                </View>
                <Text style={styles.lastMessage} numberOfLines={1}>
                  {item.lastMessage}
                </Text>
              </View>
              {item.unreadCount > 0 && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadText}>{item.unreadCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <Modal
        visible={!!selectedConversation}
        animationType="slide"
        onRequestClose={() => setSelectedConversation(null)}
      >
        {selectedConversation && (
          <SafeAreaView style={styles.chatContainer} edges={['top', 'bottom']}>
            <View style={styles.chatHeader}>
              <TouchableOpacity
                onPress={() => setSelectedConversation(null)}
                style={styles.backButton}
                activeOpacity={0.7}
              >
                <Text style={styles.backText}>Back</Text>
              </TouchableOpacity>
              <View style={styles.chatHeaderInfo}>
                <Text style={styles.chatHeaderName}>
                  {selectedConversation.participant.displayName}
                </Text>
              </View>
              <View style={styles.placeholder} />
            </View>

            <View style={styles.chatContent}>
              <View style={styles.chatBubbleContainer}>
                <View style={[styles.chatBubble, styles.receivedBubble]}>
                  <Text style={styles.chatBubbleText}>
                    {selectedConversation.lastMessage}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.chatInput}>
              <TextInput
                style={styles.messageInput}
                placeholder="Type a message..."
                placeholderTextColor={Colors.secondaryText}
                value={messageText}
                onChangeText={setMessageText}
                multiline
              />
              <TouchableOpacity style={styles.sendButton} activeOpacity={0.7}>
                <Send size={20} color={Colors.surface} />
              </TouchableOpacity>
            </View>

            <View style={styles.quickReplies}>
              <Text style={styles.quickRepliesLabel}>Quick Replies:</Text>
              <View style={styles.quickRepliesRow}>
                <TouchableOpacity style={styles.quickReply} activeOpacity={0.7}>
                  <Text style={styles.quickReplyText}>Thanks!</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickReply} activeOpacity={0.7}>
                  <Text style={styles.quickReplyText}>Sounds good</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickReply} activeOpacity={0.7}>
                  <Text style={styles.quickReplyText}>Let me check</Text>
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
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
  header: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    ...Typography.h2,
    color: Colors.primaryText,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: Colors.accent,
  },
  tabText: {
    ...Typography.body,
    color: Colors.secondaryText,
  },
  activeTabText: {
    ...Typography.bodyBold,
    color: Colors.accent,
  },
  badge: {
    backgroundColor: Colors.error,
    borderRadius: BorderRadius.full,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  badgeText: {
    ...Typography.small,
    fontSize: 10,
    color: Colors.surface,
    fontWeight: '700',
  },
  list: {
    padding: Spacing.md,
  },
  requestCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  requestHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.full,
  },
  requestInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  name: {
    ...Typography.bodyBold,
    color: Colors.primaryText,
  },
  time: {
    ...Typography.small,
    color: Colors.secondaryText,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.warning,
  },
  acceptedBadge: {
    backgroundColor: Colors.success,
  },
  declinedBadge: {
    backgroundColor: Colors.secondaryText,
  },
  statusText: {
    ...Typography.small,
    color: Colors.surface,
    fontWeight: '600',
  },
  message: {
    ...Typography.body,
    color: Colors.primaryText,
    marginBottom: Spacing.md,
  },
  requestActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  declineButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
  },
  declineButtonText: {
    ...Typography.bodyBold,
    color: Colors.error,
  },
  acceptButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
  },
  acceptButtonText: {
    ...Typography.bodyBold,
    color: Colors.surface,
  },
  conversationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  conversationInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  conversationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  lastMessage: {
    ...Typography.body,
    color: Colors.secondaryText,
  },
  unreadBadge: {
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.full,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
    marginLeft: Spacing.sm,
  },
  unreadText: {
    ...Typography.small,
    color: Colors.surface,
    fontWeight: '700',
  },
  chatContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: Spacing.xs,
    minWidth: 60,
  },
  backText: {
    ...Typography.bodyBold,
    color: Colors.accent,
  },
  chatHeaderInfo: {
    flex: 1,
    alignItems: 'center',
  },
  chatHeaderName: {
    ...Typography.bodyBold,
    color: Colors.primaryText,
  },
  placeholder: {
    width: 60,
  },
  chatContent: {
    flex: 1,
    padding: Spacing.md,
  },
  chatBubbleContainer: {
    marginBottom: Spacing.md,
  },
  chatBubble: {
    maxWidth: '80%',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  receivedBubble: {
    backgroundColor: Colors.surface,
    alignSelf: 'flex-start',
  },
  chatBubbleText: {
    ...Typography.body,
    color: Colors.primaryText,
  },
  chatInput: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.sm,
  },
  messageInput: {
    flex: 1,
    ...Typography.body,
    color: Colors.primaryText,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickReplies: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  quickRepliesLabel: {
    ...Typography.caption,
    color: Colors.secondaryText,
    marginBottom: Spacing.xs,
  },
  quickRepliesRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  quickReply: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quickReplyText: {
    ...Typography.caption,
    color: Colors.primaryText,
  },
});
