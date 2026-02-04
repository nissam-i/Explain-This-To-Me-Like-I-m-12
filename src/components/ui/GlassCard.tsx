import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import './GlassCard.css';

interface GlassCardProps extends HTMLMotionProps<'div'> {
    children: ReactNode;
    className?: string;
    variant?: 'frosted' | 'clear' | 'solid';
}

export function GlassCard({ children, className = '', variant = 'frosted', ...props }: GlassCardProps) {
    return (
        <motion.div
            className={`glass-card glass-card--${variant} ${className}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            {...props}
        >
            {children}
        </motion.div>
    );
}
