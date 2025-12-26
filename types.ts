
export interface Project {
  id: string;
  name: string;
  location: string;
  image: string;
  description: string;
  status: 'Complete' | 'Upcoming' | 'Under Construction';
  category: 'Residential' | 'Commercial' | 'Retail';
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  rating: number;
}

export interface LocationData {
  name: string;
  coords: [number, number, number];
  projectsCount: number;
}
