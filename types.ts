export enum MealType {
  BREAKFAST = 'Breakfast',
  LUNCH = 'Lunch',
  SNACKS = 'Snacks',
  DINNER = 'Dinner'
}

export interface MenuItem {
  id: string;
  day: string;
  meals: {
    [key in MealType]: string[];
  };
}

export interface BusRoute {
  id: string;
  routeNumber: string;
  destination: string;
  stops: string[];
  departureTime: string;
}

export interface Fee {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  status: 'PAID' | 'PENDING' | 'OVERDUE';
  type: 'TUITION' | 'HOSTEL' | 'EXAM' | 'OTHER';
}

export interface PortalLink {
  id: string;
  title: string;
  url: string;
  icon: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}