
export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  percentage: number;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
}
