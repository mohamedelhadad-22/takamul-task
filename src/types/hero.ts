export interface HeroSlide {
  id: string | number;
  type: "image" | "video";
  backgroundUrl: string;
  frontImageUrl?: string;
  titleKey: string;
  descriptionKey: string;
  buttonLink: string;
}
