"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface HackerTextProps {
    text: string;
    className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+";

export default function HackerText({ text, className }: HackerTextProps) {
    const [displayText, setDisplayText] = useState(text);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const scramble = useCallback(() => {
        let iteration = 0;

        clearInterval(intervalRef.current as NodeJS.Timeout);

        intervalRef.current = setInterval(() => {
            setDisplayText(() => {
                return text
                    .split("")
                    .map((char, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return CHARS[Math.floor(Math.random() * CHARS.length)];
                    })
                    .join("");
            });

            if (iteration >= text.length) {
                clearInterval(intervalRef.current as NodeJS.Timeout);
            }

            iteration += 1 / 3;
        }, 30);
    }, [text]);

    useEffect(() => {
        scramble();
        return () => clearInterval(intervalRef.current as NodeJS.Timeout);
    }, [text, scramble]);

    return (
        <span
            className={className}
            onMouseEnter={scramble}
            style={{ fontFamily: 'monospace' }} // Ensure monospaced font for better effect
        >
            {displayText}
        </span>
    );
}
