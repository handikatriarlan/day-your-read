import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../services/api';
import type { Diary } from '../../types';
import { Button, Modal } from '../../components';
import { formatDateTime } from '../../utils/helpers';
import { MOOD_EMOJIS } from '../../utils/constants';
import './DiaryDetail.css';

export const DiaryDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [diary, setDiary] = useState<Diary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    loadDiary();
  }, [id]);

  const loadDiary = async () => {
    if (!id) return;
    try {
      const response = await api.getDiary(Number(id));
      setDiary(response.data);
    } catch (error) {
      console.error('Failed to load diary', error);
      navigate('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    setIsDeleting(true);
    try {
      await api.deleteDiary(Number(id));
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to delete diary', error);
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  if (!diary) {
    return <div className="loading">Diary not found</div>;
  }

  return (
    <div className="diary-detail-container">
      <div className="diary-detail-header">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          ← Back
        </Button>
        <div className="diary-detail-actions">
          <Button variant="secondary" onClick={() => navigate(`/diary/edit/${diary.id}`)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
            Delete
          </Button>
        </div>
      </div>

      <div className="diary-detail-content">
        <div className="diary-detail-title-section">
          {diary.mood && <span className="diary-detail-mood">{MOOD_EMOJIS[diary.mood]}</span>}
          <h1 className="diary-detail-title">{diary.title}</h1>
        </div>

        <div className="diary-detail-meta">
          <span className="diary-detail-date">{formatDateTime(diary.createdAt)}</span>
          {diary.isPublic && <span className="diary-detail-badge">Public</span>}
        </div>

        {diary.tags.length > 0 && (
          <div className="diary-detail-tags">
            {diary.tags.map((tag) => (
              <span
                key={tag.id}
                className="diary-detail-tag"
                style={{ backgroundColor: tag.color + '20', color: tag.color }}
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}

        <div className="diary-detail-body">
          <p className="diary-detail-text">{diary.content}</p>
        </div>

        {diary.updatedAt !== diary.createdAt && (
          <div className="diary-detail-footer">
            <span className="diary-detail-updated">
              Last updated: {formatDateTime(diary.updatedAt)}
            </span>
          </div>
        )}
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Entry"
        maxWidth="sm"
      >
        <div className="delete-modal-content">
          <p>Are you sure you want to delete this diary entry? This action cannot be undone.</p>
          <div className="delete-modal-actions">
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)} fullWidth>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete} isLoading={isDeleting} fullWidth>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
