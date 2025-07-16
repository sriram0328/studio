
"use client";

import { useState, useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Rocket, Star, Shield } from 'lucide-react';
import { QuizGame } from '@/components/games/quiz-game';
import type { Question } from '@/components/games/quiz-game';
import { PuzzleGame } from '@/components/games/puzzle-game';
import type { Puzzle } from '@/components/games/puzzle-game';
import { MemoryGame } from '@/components/games/memory-game';
import type { CardItem } from '@/components/games/memory-game';

type GameType = 'quiz' | 'puzzle' | 'memory';
type Difficulty = 'beginner' | 'intermediate' | 'advanced';

const gamePool: GameType[] = ['quiz', 'puzzle', 'memory'];

const getDifficulty = (level: number): Difficulty => {
  if (level < 4) return 'beginner';
  if (level < 8) return 'intermediate';
  return 'advanced';
};

const getLevelBadge = (level: number) => {
    const difficulty = getDifficulty(level);
    switch(difficulty) {
        case 'beginner': return <Badge variant="secondary"><Shield className="mr-1 h-3 w-3"/>{difficulty}</Badge>
        case 'intermediate': return <Badge><Star className="mr-1 h-3 w-3"/>{difficulty}</Badge>
        case 'advanced': return <Badge variant="destructive"><Rocket className="mr-1 h-3 w-3"/>{difficulty}</Badge>
    }
}

// Mock question/content generators
const generateQuizQuestions = (level: number): Question[] => {
    return Array.from({ length: 5 }, (_, i) => {
        const num1 = Math.floor(Math.random() * (level * 5)) + 1;
        const num2 = Math.floor(Math.random() * (level * 5)) + 1;
        const correctAnswer = num1 + num2;
        const options = new Set([
            correctAnswer,
            correctAnswer + level,
            correctAnswer - level,
            correctAnswer + (level * 2),
        ]);
        while(options.size < 4) {
            options.add(correctAnswer + Math.floor(Math.random() * 5) + 1);
        }

        return {
            type: 'math',
            questionText: `What is ${num1} + ${num2}?`,
            options: Array.from(options).sort(() => Math.random() - 0.5),
            correctAnswer: correctAnswer,
        };
    });
};

const generatePuzzles = (level: number): Puzzle[] => {
    const words = ['apple', 'banana', 'cloud', 'train', 'school', 'water', 'earth', 'friend', 'smile', 'happy'];
    return [
        {
            word: words[level % words.length] || 'genius',
            hint: `A ${ (words[level % words.length] || 'genius').length }-letter word.`,
        }
    ];
};

const generateMemoryItems = (level: number): CardItem[] => {
    const icons = ['dog', 'cat', 'tree', 'sun', 'star', 'moon', 'car', 'bus', 'house', 'boat', 'fish', 'bird'];
    const numPairs = Math.min(Math.max(level + 1, 2), 8);
    const selectedIcons = icons.slice(0, numPairs);
    const items = [...selectedIcons, ...selectedIcons].sort(() => Math.random() - 0.5);
    return items.map((icon, index) => ({
        id: `${index}`,
        type: icon,
    }))
};


export default function GamifiedLearningPage() {
    const [gameSessionActive, setGameSessionActive] = useState(false);
    const [currentGameType, setCurrentGameType] = useState<GameType>('quiz');
    const [lastGameType, setLastGameType] = useState<GameType | null>(null);
    const [level, setLevel] = useState(1);
    const [score, setScore] = useState(0);
    const [gamesPlayed, setGamesPlayed] = useState(0);

    const quizQuestions = useMemo(() => generateQuizQuestions(level), [level]);
    const puzzles = useMemo(() => generatePuzzles(level), [level]);
    const memoryItems = useMemo(() => generateMemoryItems(level), [level]);

    const selectNextGame = useCallback(() => {
        let nextGame;
        do {
            nextGame = gamePool[Math.floor(Math.random() * gamePool.length)];
        } while (gamePool.length > 1 && nextGame === lastGameType);

        setCurrentGameType(nextGame);
        setLastGameType(nextGame);
    }, [lastGameType]);
    
    const handleGameComplete = useCallback((gameScore: number) => {
        const newTotalScore = score + gameScore;
        const newGamesPlayed = gamesPlayed + 1;

        setScore(newTotalScore);
        setGamesPlayed(newGamesPlayed);

        // Level up every 2 games if score is high enough
        if (newGamesPlayed % 2 === 0 && newTotalScore > (level * 50)) {
            setLevel(prev => prev + 1);
        }
        
        selectNextGame();
    }, [score, gamesPlayed, selectNextGame, level]);
    
    const handleStartSession = () => {
        setGameSessionActive(true);
        setLevel(1);
        setScore(0);
        setGamesPlayed(0);
        selectNextGame();
    };

    const handleEndSession = () => {
        setGameSessionActive(false);
    };

    const renderGame = () => {
        switch (currentGameType) {
            case 'quiz':
                return <QuizGame questions={quizQuestions} onGameComplete={handleGameComplete} />;
            case 'puzzle':
                 return <PuzzleGame puzzles={puzzles} onGameComplete={handleGameComplete} />;
            case 'memory':
                return <MemoryGame items={memoryItems} onGameComplete={handleGameComplete} />
            default:
                return <p>No game selected.</p>;
        }
    };

    if (!gameSessionActive) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <Card className="w-full max-w-lg text-center">
                    <CardHeader className="items-center">
                        <div className="p-4 border rounded-full bg-primary/10">
                            <Rocket className="w-10 h-10 text-primary" />
                        </div>
                        <CardTitle className="font-headline pt-4">Learning Games Arcade</CardTitle>
                        <CardDescription>An adaptive game system to make learning fun and engaging.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <p className="text-muted-foreground mb-6">Start a new session to begin playing. The games will get harder as you level up!</p>
                       <Button onClick={handleStartSession} size="lg">Start New Session</Button>
                    </CardContent>
                </Card>
            </div>
        );
    }
    
    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="font-headline">Learning Arcade</CardTitle>
                        <Button variant="outline" onClick={handleEndSession}>End Session</Button>
                    </div>
                    <div className="flex items-center gap-4 text-sm pt-2">
                        <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-400" />
                            <span className="font-semibold">{score} Points</span>
                        </div>
                        <div className="flex items-center gap-2">
                             <span className="text-muted-foreground">Level:</span>
                             <span className="font-semibold">{level}</span>
                             {getLevelBadge(level)}
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <div className="w-full">
                {renderGame()}
            </div>
        </div>
    );
}
