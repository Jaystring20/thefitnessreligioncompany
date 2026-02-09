export interface Participant {
  id: number;
  name: string;
  avatar: string;
  points: number;
  distanceKm: number;
  daysActive: number;
  streak: number;
  category: 'distance' | 'consistency' | 'community';
}

export const mockParticipants: Participant[] = [
  { id: 1, name: 'Thabo Mokoena', avatar: '🏃', points: 4850, distanceKm: 312, daysActive: 28, streak: 28, category: 'distance' },
  { id: 2, name: 'Naledi Dlamini', avatar: '💪', points: 4620, distanceKm: 289, daysActive: 27, streak: 25, category: 'consistency' },
  { id: 3, name: 'Sipho Ndlovu', avatar: '🔥', points: 4380, distanceKm: 274, daysActive: 26, streak: 22, category: 'distance' },
  { id: 4, name: 'Zanele Khumalo', avatar: '⚡', points: 4100, distanceKm: 256, daysActive: 25, streak: 20, category: 'community' },
  { id: 5, name: 'Bongani Mthembu', avatar: '🏆', points: 3890, distanceKm: 243, daysActive: 24, streak: 18, category: 'distance' },
  { id: 6, name: 'Lerato Mashaba', avatar: '🌟', points: 3650, distanceKm: 228, daysActive: 23, streak: 17, category: 'consistency' },
  { id: 7, name: 'Mandla Zulu', avatar: '💯', points: 3420, distanceKm: 214, daysActive: 22, streak: 15, category: 'community' },
  { id: 8, name: 'Palesa Molefe', avatar: '🎯', points: 3200, distanceKm: 200, daysActive: 21, streak: 14, category: 'distance' },
  { id: 9, name: 'Tshegofatso Phiri', avatar: '🚀', points: 2980, distanceKm: 186, daysActive: 20, streak: 12, category: 'consistency' },
  { id: 10, name: 'Kagiso Mahlangu', avatar: '✨', points: 2750, distanceKm: 172, daysActive: 19, streak: 11, category: 'community' },
  { id: 11, name: 'Dineo Sithole', avatar: '🏅', points: 2540, distanceKm: 159, daysActive: 18, streak: 10, category: 'distance' },
  { id: 12, name: 'Lebo Nkosi', avatar: '💎', points: 2320, distanceKm: 145, daysActive: 17, streak: 9, category: 'consistency' },
  { id: 13, name: 'Neo Botha', avatar: '🎖', points: 2100, distanceKm: 131, daysActive: 16, streak: 8, category: 'community' },
  { id: 14, name: 'Refilwe Tau', avatar: '🏃', points: 1880, distanceKm: 118, daysActive: 15, streak: 7, category: 'distance' },
  { id: 15, name: 'Katlego Makgoba', avatar: '💪', points: 1660, distanceKm: 104, daysActive: 14, streak: 6, category: 'consistency' },
];

export const campaignStats = {
  totalParticipants: 847,
  totalDistanceKm: 12450,
  daysRemaining: 18,
  topStreak: 28,
  goalDistanceKm: 20000,
};
