export type MotionAnimationProject = {
  id: string;
  poster: string;
  previewVideo: string;
  aspectRatio: "9 / 16";
};

const mediaRoot = "/media-optimized/motion-animation";
const posterRoot = "/projects/motion-animation";

export const motionAnimationProjects: MotionAnimationProject[] = [
  {
    id: "motion-01",
    poster: `${posterRoot}/motion-01.jpg`,
    previewVideo: `${mediaRoot}/motion-01.mp4`,
    aspectRatio: "9 / 16",
  },
  {
    id: "motion-02",
    poster: `${posterRoot}/motion-02.jpg`,
    previewVideo: "/projects/motion-animation/motion-02.mp4",
    aspectRatio: "9 / 16",
  },
  {
    id: "motion-03",
    poster: `${posterRoot}/motion-03.jpg`,
    previewVideo: `${mediaRoot}/motion-03.mp4`,
    aspectRatio: "9 / 16",
  },
  {
    id: "motion-04",
    poster: `${posterRoot}/motion-04.jpg`,
    previewVideo: `${mediaRoot}/motion-04.mp4`,
    aspectRatio: "9 / 16",
  },
  {
    id: "motion-05",
    poster: `${posterRoot}/motion-05.jpg`,
    previewVideo: `${mediaRoot}/motion-05.mp4`,
    aspectRatio: "9 / 16",
  },
];
