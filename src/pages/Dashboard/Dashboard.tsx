import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import type { Diary, DiaryStats } from '../../types';
import { Button, Card } from '../../components';
import { formatDate, truncateText } from '../../utils/helpers';
import { MOOD_EMOJIS } from '../../utils/constants';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [stats, setStats] = useState<DiaryStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [diariesRes, statsRes] = await Promise.all([
        api.getDiaries({ page: 1, limit: 6, sortBy: 'createdAt', sortOrder: 'desc' }),
        api.getDiaryStats(),
      ]);
      setDiaries(diariesRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Failed to load dashboard', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">My Diary</h1>
          <p className="dashboard-subtitle">Your personal space for thoughts and memories</p>
        </div>
        <Button onClick={() => navigate('/diary/new')}>New Entry</Button>
      </div>

      {stats && (
        <div className="stats-grid">
          <Card className="stat-card">
            <div className="stat-value">{stats.totalDiaries}</div>
            <div className="stat-label">Total Entries</div>
          </Card>
          <Card className="stat-card">
            <div className="stat-value">{stats.recentDiaries}</div>
            <div className="stat-label">Recent (7 days)</div>
          </Card>
          <Card className="stat-card">
            <div className="stat-value">
              {stats.topTags[0] ? stats.topTags[0].tag.name : 'None'}
            </div>
            <div className="stat-label">Top Tag</div>
          </Card>
        </div>
      )}

      <div className="section">
        <div className="section-header">
          <h2 className="section-title">Recent Entries</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/diaries')}>
            View All
          </Button>
        </div>

        {diaries.length === 0 ? (
          <Card className="empty-state">
            <p className="empty-text">No entries yet. Start writing your first diary entry!</p>
            <Button onClick={() => navigate('/diary/new')}>Create Entry</Button>
          </Card>
        ) : (
          <div className="diaries-grid">
            {diaries.map((diary) => (
              <Card
                key={diary.id}
                className="diary-card"
                hover
                onClick={() => navigate(`/diary/${diary.id}`)}
              >
                <div className="diary-card-header">
                  <h3 className="diary-card-title">{truncateText(diary.title, 50)}</h3>
                  {diary.mood && (
                    <span className="diary-mood">{MOOD_EMOJIS[diary.mood]}</span>
                  )}
                </div>
                <p className="diary-card-content">{truncateText(diary.content, 150)}</p>
                <div className="diary-card-footer">
                  <span className="diary-card-date">{formatDate(diary.createdAt)}</span>
                  <div className="diary-card-tags">
                    {diary.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag.id}
                        className="diary-tag"
                        style={{ backgroundColor: tag.color + '20', color: tag.color }}
                      >
                        {tag.name}
                      </span>
                    ))}
                    {diary.tags.length > 2 && (
                      <span className="diary-tag-more">+{diary.tags.length - 2}</span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
