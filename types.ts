
export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Expert {
  id: number;
  name: string;
  role: string;
  description: string;
  rating: number;
  reviews: number;
  image: string;
  tags: string[];
  price: string;
}

export interface UserProfile {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  avatar: string;
  username: string;
}
