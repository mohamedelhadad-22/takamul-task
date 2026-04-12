export interface StrapiImage {
  data: {
    attributes: {
      url: string;
    };
  } | null;
}

export interface SliderItem {
  id: number;
  Title: string;
  Description: string;
  ButtonText: string;
  ButtonLink: string;
  MediaFile: StrapiImage;
}

export interface HomepageData {
  TestimonialsTitle: string;
  TestimonialsDescription: string;
  Slider: SliderItem[];
}

export interface TeamMemberData {
  id: number;
  Name: string;
  Role: string;
  Order: number;
  Image: StrapiImage;
}

export interface ClientData {
  id: number;
  Name: string;
  Role: string;
  Testimonial: string;
  Logo: StrapiImage;
  ClientPhoto: StrapiImage;
}

export interface ServiceData {
  id: number;
  Title: string;
  Slug: string;
  Description?: string;
  Content: any[];
  CoverImage?: StrapiImage;
  Image?: StrapiImage; // Wait, actually the curl response showed "Image":null for service. But instructions said CoverImage. We'll support both.
}
