export type MoodType =
  | 'HAPPY'
  | 'SAD'
  | 'EXCITED'
  | 'ANXIOUS'
  | 'CALM'
  | 'ANGRY'
  | 'GRATEFUL'
  | 'TIRED'
  | 'MOTIVATED'
  | 'CONFUSED';

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  id: number;
  name: string;
  color: string;
  createdAt?: string;
  usageCount?: number;
}

export interface Diary {
  id: number;
  title: string;
  content: string;
  mood: MoodType | null;
  isPublic: boolean;
  userId: number;
  createdAt: string;
  updatedAt: string;
  tags: Tag[];
  attachmentsCount?: number;
  user?: {
    id: number;
    name: string;
    username: string;
  };
}

export interface DiaryStats {
  totalDiaries: number;
  recentDiaries: number;
  moodDistribution: Array<{
    mood: MoodType;
    count: number;
  }>;
  topTags: Array<{
    tag: Tag;
    count: number;
  }>;
}

export interface UserProfile extends User {
  diariesCount: number;
  tagsCount: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  name?: string;
  username: string;
  email: string;
  password: string;
}

export interface CreateDiaryRequest {
  title: string;
  content: string;
  mood?: MoodType;
  isPublic?: boolean;
  tagIds?: number[];
}

export interface UpdateDiaryRequest {
  title?: string;
  content?: string;
  mood?: MoodType;
  isPublic?: boolean;
  tagIds?: number[];
}

export interface CreateTagRequest {
  name: string;
  color?: string;
}

export interface DiaryFilters {
  page?: number;
  limit?: number;
  mood?: MoodType;
  tagIds?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  isPublic?: boolean;
  sortBy?: 'createdAt' | 'updatedAt' | 'title';
  sortOrder?: 'asc' | 'desc';
}
