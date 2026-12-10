export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: "Professional" | "Freelance" | "Personal";
  description: string;
  overview?: string;
  challenge?: string;
  role?: string;
  technologies?: string[];
  features?: string[];
  outcome?: string;
  thumbnail?: ProjectImage;
  images?: ProjectImage[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
};
