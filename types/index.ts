export interface Meditation {
  id: string;
  title: string;
  type:
    | "calm"
    | "love"
    | "instrumental"
    | "sleep"
    | "sleep-music"
    | "nature"
    | "story"
    | "self";
  file: string;
  image: string; // اضافه کردن فیلد URL تصویر
  file2: string;
  image2: string; // اضافه کردن فیلد URL تصویر
  duration: number;
  description: string;
  exhaleDuration?: number;
  inhaleDuration?: number;
  holdDuration?: number;
  isPro?: boolean;
  createdAt?: Date;
  isPremium?: boolean;
  isSuggested?: boolean;
}
