export interface Survey {
    id: number;
    title: string;
    description?: string;
    category: string;
    endDate?: string;
    questions?: Question[];
}

export interface Question {
    id: number;
    text: string;
    allowMultiple: boolean;
    answers: Answer[];
}

export interface Answer {
    id: number;
    text: string;
    votes: number;
}

export const CATEGORIES = [
    'Team Activities',
    'Health & Wellness',
    'Gaming & Entertainment',
    'Education & Learning',
    'Lifestyle & Preferences',
    'Technology & Innovation',
];

export interface NewSurvey {
    title: string;
    description: string;
    category: string;
    endDate: string;
    questions: NewQuestion[];
}

export interface NewQuestion {
    text: string;
    allowMultiple: boolean;
    answers: string[];
}