import React from 'react';
import type { TextareaHTMLAttributes } from 'react';
import './Textarea.css';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  fullWidth = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`textarea-wrapper ${fullWidth ? 'textarea-full' : ''}`}>
      {label && <label className="textarea-label">{label}</label>}
      <textarea className={`textarea ${error ? 'textarea-error' : ''} ${className}`} {...props} />
      {error && <span className="textarea-error-text">{error}</span>}
    </div>
  );
};
