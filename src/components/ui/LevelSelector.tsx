import { motion } from 'framer-motion';
import './LevelSelector.css';

export type ExplanationLevel = '8' | '12' | '18';

interface LevelSelectorProps {
    selectedLevel: ExplanationLevel;
    onSelect: (level: ExplanationLevel) => void;
}

export function LevelSelector({ selectedLevel, onSelect }: LevelSelectorProps) {
    const levels: { id: ExplanationLevel; label: string }[] = [
        { id: '8', label: 'Like I’m 8' },
        { id: '12', label: 'Like I’m 12' },
        { id: '18', label: 'Like I’m 18' },
    ];

    return (
        <div className="level-selector">
            {levels.map((level) => (
                <button
                    key={level.id}
                    onClick={() => onSelect(level.id)}
                    className={`level-pill ${selectedLevel === level.id ? 'active' : ''}`}
                >
                    {selectedLevel === level.id && (
                        <motion.div
                            layoutId="activePill"
                            className="active-bg"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                    )}
                    <span className="level-label">{level.label}</span>
                </button>
            ))}
        </div>
    );
}
