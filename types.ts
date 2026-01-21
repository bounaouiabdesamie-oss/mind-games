
export enum GameType {
  LOGIC = 'LOGIC',
  MEMORY = 'MEMORY',
  MATH = 'MATH',
  SPEED = 'SPEED'
}

export interface LogicPuzzle {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface GameSession {
  id: string;
  type: GameType;
  score: number;
  timestamp: number;
  duration: number; // in seconds
}

export interface UserStats {
  sessions: GameSession[];
  totalScore: number;
  bestScores: Record<GameType, number>;
}
