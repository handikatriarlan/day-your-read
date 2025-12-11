import axios from 'axios';
import type { AxiosInstance, AxiosError } from 'axios';
import type {
  ApiResponse,
  LoginRequest,
  RegisterRequest,
  User,
  Diary,
  DiaryFilters,
  CreateDiaryRequest,
  UpdateDiaryRequest,
  DiaryStats,
  Tag,
  CreateTagRequest,
  UserProfile,
} from '../types';
import { API_BASE_URL } from '../utils/constants';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle token expiration
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Authentication
  async login(data: LoginRequest): Promise<ApiResponse<{ user: User; token: string }>> {
    const response = await this.api.post('/api/auth/login', data);
    return response.data;
  }

  async register(data: RegisterRequest): Promise<ApiResponse<User>> {
    const response = await this.api.post('/api/auth/register', data);
    return response.data;
  }

  // User Profile
  async getProfile(): Promise<ApiResponse<UserProfile>> {
    const response = await this.api.get('/api/user/profile');
    return response.data;
  }

  async updateProfile(name: string): Promise<ApiResponse<User>> {
    const response = await this.api.put('/api/user/profile', { name });
    return response.data;
  }

  async changePassword(
    currentPassword: string,
    newPassword: string
  ): Promise<ApiResponse<null>> {
    const response = await this.api.post('/api/user/change-password', {
      currentPassword,
      newPassword,
    });
    return response.data;
  }

  // Diaries
  async getDiaries(filters?: DiaryFilters): Promise<ApiResponse<Diary[]>> {
    const response = await this.api.get('/api/diaries', { params: filters });
    return response.data;
  }

  async getDiary(id: number): Promise<ApiResponse<Diary>> {
    const response = await this.api.get(`/api/diaries/${id}`);
    return response.data;
  }

  async createDiary(data: CreateDiaryRequest): Promise<ApiResponse<Diary>> {
    const response = await this.api.post('/api/diaries', data);
    return response.data;
  }

  async updateDiary(id: number, data: UpdateDiaryRequest): Promise<ApiResponse<Diary>> {
    const response = await this.api.put(`/api/diaries/${id}`, data);
    return response.data;
  }

  async deleteDiary(id: number): Promise<ApiResponse<null>> {
    const response = await this.api.delete(`/api/diaries/${id}`);
    return response.data;
  }

  async getDiaryStats(): Promise<ApiResponse<DiaryStats>> {
    const response = await this.api.get('/api/diaries/stats');
    return response.data;
  }

  // Tags
  async getTags(search?: string): Promise<ApiResponse<Tag[]>> {
    const response = await this.api.get('/api/tags', { params: { search } });
    return response.data;
  }

  async getTag(id: number): Promise<ApiResponse<Tag>> {
    const response = await this.api.get(`/api/tags/${id}`);
    return response.data;
  }

  async createTag(data: CreateTagRequest): Promise<ApiResponse<Tag>> {
    const response = await this.api.post('/api/tags', data);
    return response.data;
  }

  async updateTag(id: number, data: CreateTagRequest): Promise<ApiResponse<Tag>> {
    const response = await this.api.put(`/api/tags/${id}`, data);
    return response.data;
  }

  async deleteTag(id: number): Promise<ApiResponse<null>> {
    const response = await this.api.delete(`/api/tags/${id}`);
    return response.data;
  }
}

export const api = new ApiService();
