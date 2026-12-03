// Planet and project types
export interface PlanetData {
  id: string;
  name: string;
  nameRu: string;
  projectName: string;
  projectNameRu: string;
  route: string;
  color: string;
  emissiveColor: string;
  size: number;
  orbitRadius: number;
  orbitSpeed: number;
  rotationSpeed: number;
  tilt: number;
  description: string;
  hasRings?: boolean;
  ringColor?: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  category: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  description: string;
  inStock: boolean;
}

export interface Course {
  id: number;
  title: string;
  instructor: string;
  instructorAvatar: string;
  category: string;
  level: string;
  rating: number;
  students: number;
  price: number;
  image: string;
  description: string;
  duration: string;
  lessons: CourseLesson[];
  progress?: number;
}

export interface CourseLesson {
  id: number;
  title: string;
  duration: string;
  completed?: boolean;
  type: 'video' | 'text' | 'quiz';
}

export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string[];
  rating: number;
  duration: string;
  poster: string;
  backdrop: string;
  description: string;
  director: string;
  cast: string[];
  isFavorite?: boolean;
}

export interface DashboardKPI {
  title: string;
  value: string;
  change: number;
  icon: string;
  color: string;
}

export interface SocialPost {
  id: number;
  author: UserProfile;
  content: string;
  image?: string;
  likes: number;
  comments: SocialComment[];
  bookmarked: boolean;
  liked: boolean;
  createdAt: string;
}

export interface SocialComment {
  id: number;
  author: UserProfile;
  content: string;
  createdAt: string;
}

export interface UserProfile {
  id: number;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  posts: number;
}

export interface WeatherData {
  city: string;
  country: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  pressure: number;
  description: string;
  icon: string;
  sunrise: string;
  sunset: string;
  hourly: HourlyWeather[];
  weekly: DailyWeather[];
}

export interface HourlyWeather {
  time: string;
  temp: number;
  icon: string;
}

export interface DailyWeather {
  day: string;
  tempMax: number;
  tempMin: number;
  icon: string;
  description: string;
}

export interface MusicTrack {
  id: number;
  title: string;
  artist: string;
  album: string;
  cover: string;
  duration: number;
  src?: string;
  genre: string;
  isFavorite?: boolean;
}

export interface Playlist {
  id: number;
  name: string;
  cover: string;
  tracks: number[];
}

export interface CompanyCase {
  id: number;
  title: string;
  client: string;
  category: string;
  image: string;
  description: string;
  technologies: string[];
  results: string[];
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  avatar: string;
  bio: string;
}
