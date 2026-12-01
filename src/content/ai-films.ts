import type { AIFilm } from "@/types/ai-film";

const mediaRoot = "/projects/ai-films";

export const aiFilms: AIFilm[] = [
  {
    slug: "kolkata-culture-film",
    title: "Kolkata Culture Film",
    category: "AI Storytelling / Festival Films",
    brand: "Leysha",
    description: "A cultural storytelling film for Leysha, bringing Kolkata's festive spirit to life.",
    contribution:
      "Transformed designer-provided frames into realistic visuals and enhanced the film with music, sound effects and dialogue integration.",
    aspectRatio: "9 / 16",
    poster: `${mediaRoot}/kolkata-culture-film.jpg`,
    previewVideo: "/media-optimized/ai-films/reel-01.mp4",
  },
  {
    slug: "delhi-launch-teaser",
    title: "Delhi Launch Teaser",
    category: "AI Commercials",
    brand: "VANAHA",
    description: "A creative launch teaser for VANAHA, inspired by terracotta artwork.",
    contribution:
      "AI-generated every visual frame, created the video sequences and developed a fast-paced edit using trending audio.",
    aspectRatio: "9 / 16",
    poster: `${mediaRoot}/delhi-launch-teaser.jpg`,
    previewVideo: "/media-optimized/ai-films/reel-02.mp4",
  },
  {
    slug: "kolkata-kaali-puja-film",
    title: "Kolkata Kaali Puja Film",
    category: "AI Storytelling / Festival Films",
    brand: "Leysha",
    description: "A cultural festival film celebrating Kaali Puja for Leysha.",
    contribution:
      "Created character sheets, environments, visual frames and AI-generated video from scratch. Completed the entire production in six hours, delivered ahead of deadline and received appreciation from the team.",
    aspectRatio: "9 / 16",
    poster: `${mediaRoot}/kolkata-kaali-puja-film.jpg`,
    previewVideo: "/media-optimized/ai-films/reel-03.mp4",
  },
  {
    slug: "ganesh-chaturthi-film",
    title: "Ganesh Chaturthi Film",
    category: "AI Storytelling / Festival Films",
    brand: "Leysha",
    description: "A cute, Pixar-inspired 3D animated festive film for Leysha.",
    contribution:
      "Transformed a design-team-provided frame into an animated video in just two hours. The final film received positive client feedback.",
    aspectRatio: "9 / 16",
    poster: `${mediaRoot}/ganesh-chaturthi-film.jpg`,
    previewVideo: "/media-optimized/ai-films/reel-04.mp4",
  },
  {
    slug: "fathers-day-music-video",
    title: "Father's Day Music Video",
    category: "AI Commercials",
    brand: "Lifelong",
    description:
      "A one-minute Father's Day music video for Lifelong, featuring characters, storytelling and product integration.",
    contribution:
      "Developed the complete visual film using the concept and music provided by the copy team. Created multiple character scenes, environments and product shots in a single day, working against an urgent weekend deadline. Received appreciation from the team and leadership.",
    aspectRatio: "9 / 16",
    poster: `${mediaRoot}/fathers-day-music-video.jpg`,
    previewVideo: `${mediaRoot}/reel -05.mp4`,
  },
  {
    slug: "krishna-janmashtami-film",
    title: "Krishna Janmashtami Film",
    category: "AI Storytelling / Festival Films",
    brand: "Leysha",
    description: "A painting-inspired visual film celebrating Krishna Janmashtami for Leysha.",
    contribution:
      "Animated designer-provided frames and enhanced the storytelling with music, sound effects and AI-generated voiceover.",
    aspectRatio: "9 / 16",
    poster: `${mediaRoot}/krishna-janmashtami-film.jpg`,
    previewVideo: "/media-optimized/ai-films/reel-06.mp4",
  },
  {
    slug: "miniature-art-film",
    title: "Miniature Art Film",
    category: "Cinematic AI Films",
    brand: "Leysha",
    description: "A miniature-art-style visual film for Leysha.",
    contribution:
      "Transformed designer-created artwork into a stop-motion-inspired animation using subtle movement, music and sound effects while preserving the original art style.",
    aspectRatio: "9 / 16",
    poster: `${mediaRoot}/miniature-art-film.jpg`,
    previewVideo: "/media-optimized/ai-films/reel-07.mp4",
  },
  {
    slug: "monday-meals",
    title: "Cinematic 3D Knitted Yarn Stop-Motion Diorama",
    category: "Cinematic AI Films",
    brand: "Leysha",
    description: "A cinematic 3D knitted-yarn stop-motion film created for Leysha, bringing food, storytelling and handcrafted visual design together.",
    contribution:
      "Conceptualized and executed the film from script to final delivery, including creative ideation, AI frame generation, AI video generation, editing, compositing and final look development.",
    aspectRatio: "9 / 16",
    poster: `${mediaRoot}/monday-meals.jpg`,
    previewVideo: `${mediaRoot}/reel -08.mp4`,
  },
  {
    slug: "viral-kumar-trend",
    title: "Viral Kumar Trend",
    category: "AI Commercial",
    brand: "Lifelong",
    description:
      "A Lifelong campaign combining live-action footage and GenAI visuals, developed from an initial creative reference through final execution.",
    contribution:
      "Handled the on-location iPhone shoot and was involved throughout the creative execution. Generated GenAI frames and AI video sequences, combining live-action production with AI filmmaking.",
    aspectRatio: "9 / 16",
    poster: `${mediaRoot}/viral-kumar-trend.jpg`,
    previewVideo: `${mediaRoot}/reel -09.mp4`,
  },
];

export function getAIFilmBySlug(slug: string) {
  return aiFilms.find((film) => film.slug === slug);
}
