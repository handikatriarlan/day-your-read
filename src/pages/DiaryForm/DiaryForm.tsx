import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../services/api';
import type { MoodType, Tag } from '../../types';
import { Button, Input, Textarea } from '../../components';
import { MOOD_EMOJIS } from '../../utils/constants';
import './DiaryForm.css';

export const DiaryForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<MoodType | ''>('');
  const [isPublic, setIsPublic] = useState(false);
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTags();
    if (isEdit) {
      loadDiary();
    }
  }, [id]);

  const loadTags = async () => {
    try {
      const response = await api.getTags();
      setAvailableTags(response.data);
    } catch (error) {
      console.error('Failed to load tags', error);
    }
  };

  const loadDiary = async () => {
    if (!id) return;
    try {
      const response = await api.getDiary(Number(id));
      const diary = response.data;
      setTitle(diary.title);
      setContent(diary.content);
      setMood(diary.mood || '');
      setIsPublic(diary.isPublic);
      setSelectedTags(diary.tags.map((tag) => tag.id));
    } catch (error) {
      console.error('Failed to load diary', error);
      setError('Failed to load diary entry');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const data = {
        title,
        content,
        mood: mood || undefined,
        isPublic,
        tagIds: selectedTags,
      };

      if (isEdit && id) {
        await api.updateDiary(Number(id), data);
      } else {
        await api.createDiary(data);
      }

      navigate('/dashboard');
    } catch (err: unknown) {
      setError('Failed to save diary entry. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTag = (tagId: number) => {
    setSelectedTags((prev) =>
      prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]
    );
  };

  const moods: MoodType[] = [
    'HAPPY',
    'SAD',
    'EXCITED',
    'ANXIOUS',
    'CALM',
    'ANGRY',
    'GRATEFUL',
    'TIRED',
    'MOTIVATED',
    'CONFUSED',
  ];

  return (
    <div className="diary-form-container">
      <div className="diary-form-header">
        <h1 className="diary-form-title">{isEdit ? 'Edit Entry' : 'New Diary Entry'}</h1>
        <Button variant="ghost" onClick={() => navigate(-1)}>
          Cancel
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="diary-form">
        {error && <div className="form-error">{error}</div>}

        <Input
          label="Title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your entry a title..."
          required
          fullWidth
        />

        <Textarea
          label="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your thoughts..."
          rows={12}
          required
          fullWidth
        />

        <div className="form-section">
          <label className="form-label">Mood (Optional)</label>
          <div className="mood-grid">
            <button
              type="button"
              className={`mood-btn ${mood === '' ? 'mood-btn-active' : ''}`}
              onClick={() => setMood('')}
            >
              None
            </button>
            {moods.map((moodOption) => (
              <button
                key={moodOption}
                type="button"
                className={`mood-btn ${mood === moodOption ? 'mood-btn-active' : ''}`}
                onClick={() => setMood(moodOption)}
              >
                <span className="mood-emoji">{MOOD_EMOJIS[moodOption]}</span>
                <span className="mood-name">{moodOption}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <label className="form-label">Tags (Optional)</label>
          {availableTags.length === 0 ? (
            <p className="form-hint">
              No tags yet.{' '}
              <button
                type="button"
                className="link-button"
                onClick={() => navigate('/tags')}
              >
                Create one
              </button>
            </p>
          ) : (
            <div className="tags-grid">
              {availableTags.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  className={`tag-btn ${selectedTags.includes(tag.id) ? 'tag-btn-active' : ''}`}
                  style={{
                    backgroundColor: selectedTags.includes(tag.id)
                      ? tag.color
                      : tag.color + '20',
                    color: selectedTags.includes(tag.id) ? '#fff' : tag.color,
                    borderColor: tag.color,
                  }}
                  onClick={() => toggleTag(tag.id)}
                >
                  {tag.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="form-section">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="checkbox"
            />
            <span>Make this entry public</span>
          </label>
        </div>

        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isLoading}>
            {isEdit ? 'Update Entry' : 'Create Entry'}
          </Button>
        </div>
      </form>
    </div>
  );
};
