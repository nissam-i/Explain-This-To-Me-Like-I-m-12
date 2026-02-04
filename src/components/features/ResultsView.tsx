import { useRef, useEffect } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { motion } from 'framer-motion';
import { Copy, BookOpen, Lightbulb, MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import './ResultsView.css';

export interface ExplanationResult {
    overview: string;
    bulletPoints: string[];
    realWorldExample: string;
    keyTakeaway: string;
}

interface ResultsViewProps {
    result: ExplanationResult | null;
    onAskFollowUp: () => void;
}

export function ResultsView({ result, onAskFollowUp }: ResultsViewProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (result && scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [result]);

    if (!result) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="results-container"
            ref={scrollRef}
        >
            <GlassCard className="results-card" variant="frosted">
                <div className="results-header">
                    <h2 className="results-title">
                        <BookOpen size={24} className="icon-accent" />
                        Here’s the simple version
                    </h2>
                    <Button variant="ghost" onClick={() => navigator.clipboard.writeText(result.overview)}>
                        <Copy size={18} />
                        <span style={{ marginLeft: '8px' }}>Copy</span>
                    </Button>
                </div>

                <div className="results-section">
                    <p className="overview-text">{result.overview}</p>
                </div>

                <div className="results-grid">
                    <div className="result-block">
                        <h3 className="block-title">Breakdown</h3>
                        <ul className="bullet-list">
                            {result.bulletPoints.map((point, index) => (
                                <li key={index} className="bullet-item">{point}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="result-block highlight-block">
                        <h3 className="block-title">Real World Example</h3>
                        <p className="example-text">{result.realWorldExample}</p>
                    </div>
                </div>

                <div className="key-takeaway">
                    <Lightbulb size={24} className="icon-takeaway" />
                    <div>
                        <h3 className="takeaway-title">The Key Takeaway</h3>
                        <p className="takeaway-text">{result.keyTakeaway}</p>
                    </div>
                </div>

                <div className="results-footer">
                    <p className="footer-prompt">Still confused or have more questions?</p>
                    <Button variant="secondary" onClick={onAskFollowUp}>
                        <MessageCircle size={18} style={{ marginRight: '8px' }} />
                        Ask the AI Assistant
                    </Button>
                </div>
            </GlassCard>
        </motion.div>
    );
}
