export interface Profile {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  role: 'user' | 'pro';
  isVerified: boolean;
  verificationPending: boolean;
  city?: string;
  categories: string[];
  availabilityStatus: 'open' | 'busy';
  isModerator: boolean;
  followersCount: number;
  followingCount: number;
  postsCount: number;
}

export interface Post {
  id: string;
  userId: string;
  user: Profile;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  caption: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  createdAt: string;
}

export interface Story {
  id: string;
  userId: string;
  user: Profile;
  mediaUrl: string;
  hasViewed: boolean;
}

export interface ServiceRequest {
  id: string;
  requester: Profile;
  pro: Profile;
  status: 'pending' | 'accepted' | 'declined' | 'completed';
  message: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participant: Profile;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}

export interface Report {
  id: string;
  postId?: string;
  reason: string;
  status: 'pending' | 'reviewed' | 'dismissed';
  createdAt: string;
}

export const MOCK_PROFILES: Profile[] = [
  {
    id: '1',
    username: 'elenadesign',
    displayName: 'Elena Design',
    avatarUrl: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    bio: 'Visual storyteller & brand designer ✨',
    role: 'pro',
    isVerified: true,
    verificationPending: false,
    city: 'Medellin',
    categories: ['Photography', 'Branding'],
    availabilityStatus: 'open',
    isModerator: false,
    followersCount: 1250,
    followingCount: 345,
    postsCount: 24,
  },
  {
    id: '2',
    username: 'carlosfit',
    displayName: 'Carlos Fitness',
    avatarUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    bio: 'Personal trainer | Transform your body 💪',
    role: 'pro',
    isVerified: true,
    verificationPending: false,
    city: 'Mexico City',
    categories: ['Fitness', 'Coaching'],
    availabilityStatus: 'open',
    isModerator: false,
    followersCount: 2100,
    followingCount: 890,
    postsCount: 156,
  },
  {
    id: '3',
    username: 'sofiamusic',
    displayName: 'Sofia Music',
    avatarUrl: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200',
    bio: 'Singer-songwriter 🎵 | Available for events',
    role: 'pro',
    isVerified: false,
    verificationPending: true,
    city: 'Buenos Aires',
    categories: ['Music', 'Events'],
    availabilityStatus: 'open',
    isModerator: false,
    followersCount: 890,
    followingCount: 445,
    postsCount: 67,
  },
  {
    id: '4',
    username: 'diegophoto',
    displayName: 'Diego Photo',
    avatarUrl: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    bio: 'Wedding & portrait photographer 📸',
    role: 'pro',
    isVerified: true,
    verificationPending: false,
    city: 'Bogota',
    categories: ['Photography'],
    availabilityStatus: 'busy',
    isModerator: false,
    followersCount: 1580,
    followingCount: 520,
    postsCount: 198,
  },
  {
    id: '5',
    username: 'mariafashion',
    displayName: 'Maria Fashion',
    avatarUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    bio: 'Fashion enthusiast | Style tips daily',
    role: 'user',
    isVerified: false,
    verificationPending: false,
    city: 'Lima',
    categories: [],
    availabilityStatus: 'open',
    isModerator: false,
    followersCount: 520,
    followingCount: 780,
    postsCount: 45,
  },
  {
    id: '6',
    username: 'juanbeauty',
    displayName: 'Juan Beauty',
    avatarUrl: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    bio: 'Makeup artist & beauty coach',
    role: 'pro',
    isVerified: true,
    verificationPending: false,
    city: 'Medellin',
    categories: ['Beauty', 'Coaching'],
    availabilityStatus: 'open',
    isModerator: false,
    followersCount: 980,
    followingCount: 340,
    postsCount: 89,
  },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: '1',
    user: MOCK_PROFILES[0],
    mediaUrl: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=600&h=750',
    mediaType: 'image',
    caption: 'New branding project for a local coffee shop ☕️✨ #design #branding',
    likesCount: 234,
    commentsCount: 18,
    isLiked: false,
    createdAt: '2h ago',
  },
  {
    id: 'p2',
    userId: '2',
    user: MOCK_PROFILES[1],
    mediaUrl: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600&h=750',
    mediaType: 'image',
    caption: 'Morning workout complete! 💪 Who\'s ready to transform? #fitness #motivation',
    likesCount: 456,
    commentsCount: 32,
    isLiked: true,
    createdAt: '4h ago',
  },
  {
    id: 'p3',
    userId: '3',
    user: MOCK_PROFILES[2],
    mediaUrl: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600&h=750',
    mediaType: 'image',
    caption: 'Recording some new tracks today 🎵 Can\'t wait to share! #music #studio',
    likesCount: 189,
    commentsCount: 24,
    isLiked: false,
    createdAt: '6h ago',
  },
  {
    id: 'p4',
    userId: '4',
    user: MOCK_PROFILES[3],
    mediaUrl: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=600&h=750',
    mediaType: 'image',
    caption: 'Beautiful wedding ceremony yesterday 💍📸 #photography #wedding',
    likesCount: 567,
    commentsCount: 41,
    isLiked: true,
    createdAt: '1d ago',
  },
  {
    id: 'p5',
    userId: '1',
    user: MOCK_PROFILES[0],
    mediaUrl: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600&h=750',
    mediaType: 'image',
    caption: 'Golden hour magic ✨ #photography #sunset',
    likesCount: 312,
    commentsCount: 15,
    isLiked: false,
    createdAt: '1d ago',
  },
  {
    id: 'p6',
    userId: '5',
    user: MOCK_PROFILES[4],
    mediaUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=600&h=750',
    mediaType: 'image',
    caption: 'Loving this new outfit! 👗 #fashion #style',
    likesCount: 423,
    commentsCount: 28,
    isLiked: false,
    createdAt: '8h ago',
  },
];

export const MOCK_STORIES: Story[] = [
  {
    id: 's1',
    userId: '1',
    user: MOCK_PROFILES[0],
    mediaUrl: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400',
    hasViewed: false,
  },
  {
    id: 's2',
    userId: '2',
    user: MOCK_PROFILES[1],
    mediaUrl: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=400',
    hasViewed: false,
  },
  {
    id: 's3',
    userId: '3',
    user: MOCK_PROFILES[2],
    mediaUrl: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400',
    hasViewed: false,
  },
  {
    id: 's4',
    userId: '4',
    user: MOCK_PROFILES[3],
    mediaUrl: 'https://images.pexels.com/photos/1139317/pexels-photo-1139317.jpeg?auto=compress&cs=tinysrgb&w=400',
    hasViewed: true,
  },
  {
    id: 's5',
    userId: '6',
    user: MOCK_PROFILES[5],
    mediaUrl: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=400',
    hasViewed: false,
  },
];

export const MOCK_SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: 'r1',
    requester: MOCK_PROFILES[4],
    pro: MOCK_PROFILES[0],
    status: 'pending',
    message: 'Hi! I need a logo design for my new business. Are you available next week?',
    createdAt: '2h ago',
  },
  {
    id: 'r2',
    requester: MOCK_PROFILES[4],
    pro: MOCK_PROFILES[1],
    status: 'accepted',
    message: 'Looking for personal training sessions, 3x per week. Can we discuss?',
    createdAt: '1d ago',
  },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    participant: MOCK_PROFILES[4],
    lastMessage: 'Thanks! Looking forward to working with you',
    lastMessageAt: '10m ago',
    unreadCount: 2,
  },
  {
    id: 'c2',
    participant: MOCK_PROFILES[0],
    lastMessage: 'Let me check my schedule and get back to you',
    lastMessageAt: '2h ago',
    unreadCount: 0,
  },
];

export const MOCK_REPORTS: Report[] = [
  {
    id: 'rep1',
    postId: 'p3',
    reason: 'Spam content',
    status: 'pending',
    createdAt: '1h ago',
  },
  {
    id: 'rep2',
    postId: 'p6',
    reason: 'Inappropriate content',
    status: 'pending',
    createdAt: '3h ago',
  },
];

export const CATEGORIES = [
  'Photography',
  'Design',
  'Coaching',
  'Fitness',
  'Music',
  'Beauty',
  'Branding',
  'Events',
  'Wellness',
  'Art',
];

export const CITIES = [
  'Medellin',
  'Mexico City',
  'Buenos Aires',
  'Bogota',
  'Lima',
  'Santiago',
  'Sao Paulo',
  'Guadalajara',
  'Montevideo',
  'Quito',
];
