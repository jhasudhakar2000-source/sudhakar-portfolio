export type AIFilmCategory =
  | "AI Commercial"
  | "AI Commercials"
  | "AI Storytelling / Festival Films"
  | "Cinematic AI Films";

export type AIFilm = {
  slug: string;
  title: string;
  category: AIFilmCategory;
  brand: string;
  description: string;
  contribution: string;
  aspectRatio: "9 / 16" | "16 / 9";
  poster: string;
  previewVideo: string;
};
