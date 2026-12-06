export type AnimationStyle = "polaroid" | "zoom" | "slide" | "heart";

export interface Slide {
  id: string;
  subtitle: string;
  title: string;
  caption: string;
  image_url: string;
  animation_style: AnimationStyle;
  duration_ms: number;
  order_index: number;
  is_active: boolean;
  created_at?: string;
}

export interface Question {
  id: string;
  prompt: string;
  placeholder: string;
  order_index: number;
  is_active: boolean;
  created_at?: string;
}

export interface Answer {
  id: string;
  question_id: string | null;
  question_text: string;
  answer_text: string;
  mood: string | null;
  photo_url?: string | null;
  created_at: string;
}

export interface MorningContentResponse {
  slides: Slide[];
  questions: Question[];
  isDemoMode: boolean;
  usingDemoSlides: boolean;
  usingDemoQuestions: boolean;
}
