import { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { TextArea } from '../ui/TextArea';
import { LevelSelector } from '../ui/LevelSelector';
import type { ExplanationLevel } from '../ui/LevelSelector';
import { Button } from '../ui/Button';
import { Sparkles } from 'lucide-react';
import './InputSection.css';

interface InputSectionProps {
    onExplain: (text: string, level: ExplanationLevel) => void;
    isLoading?: boolean;
}

export function InputSection({ onExplain, isLoading }: InputSectionProps) {
    const [text, setText] = useState('');
    const [level, setLevel] = useState<ExplanationLevel>('12');

    const charCount = text.length;
    const maxChars = 2000;

    const handleExplain = () => {
        if (text.trim()) {
            onExplain(text, level);
        }
    };

    return (
        <div className="input-section-container">
            <GlassCard className="input-card">
                <TextArea
                    placeholder="Paste confusing text here... (Legal docs, academic papers, or just something weird)"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    charCount={charCount}
                    maxChars={maxChars}
                    rows={6}
                    disabled={isLoading}
                />

                <div className="input-actions">
                    <div className="level-wrapper">
                        <span className="level-label-text">Explain like I’m:</span>
                        <LevelSelector selectedLevel={level} onSelect={setLevel} />
                    </div>

                    <Button
                        variant="primary"
                        onClick={handleExplain}
                        disabled={!text.trim() || isLoading}
                        isLoading={isLoading}
                        className="explain-btn"
                    >
                        <Sparkles size={18} style={{ marginRight: '8px' }} />
                        Explain It
                    </Button>
                </div>
            </GlassCard>
        </div>
    );
}
