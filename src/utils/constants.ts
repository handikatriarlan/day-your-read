import type { MoodType } from '../types';

export const API_BASE_URL = 'http://localhost:3000';

export const MOOD_EMOJIS: Record<MoodType, string> = {
  HAPPY: '😊',
  SAD: '😢',
  EXCITED: '🤩',
  ANXIOUS: '😰',
  CALM: '😌',
  ANGRY: '😠',
  GRATEFUL: '🙏',
  TIRED: '😴',
  MOTIVATED: '💪',
  CONFUSED: '🤔',
};

export const MOOD_COLORS: Record<MoodType, string> = {
  HAPPY: '#FFD700',
  SAD: '#4169E1',
  EXCITED: '#FF6347',
  ANXIOUS: '#9370DB',
  CALM: '#20B2AA',
  ANGRY: '#DC143C',
  GRATEFUL: '#FF69B4',
  TIRED: '#708090',
  MOTIVATED: '#FF8C00',
  CONFUSED: '#DDA0DD',
};

export const DEFAULT_TAG_COLORS = [
  '#3B82F6', // Blue
  '#EF4444', // Red
  '#10B981', // Green
  '#F59E0B', // Amber
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#6366F1', // Indigo
  '#14B8A6', // Teal
];

export const PAGINATION_LIMITS = [10, 20, 50, 100];
