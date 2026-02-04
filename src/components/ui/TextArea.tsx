import type { TextareaHTMLAttributes } from 'react';
import './TextArea.css';

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    charCount?: number;
    maxChars?: number;
}

export function TextArea({ label, charCount, maxChars, className = '', ...props }: TextAreaProps) {
    return (
        <div className="textarea-wrapper">
            {label && <label className="textarea-label">{label}</label>}
            <textarea
                className={`textarea-input ${className}`}
                {...props}
            />
            {typeof charCount === 'number' && (
                <div className="textarea-footer">
                    <span className="char-count">
                        {charCount} / {maxChars || 500}
                    </span>
                </div>
            )}
        </div>
    );
}
