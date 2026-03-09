import { BusRoute, Fee, MealType, MenuItem, PortalLink } from './types';
import { CreditCard, GraduationCap, Bus, Utensils, Globe, FileText, User } from 'lucide-react';

export const APP_NAME = "VignanHub";

export const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const MESS_MENU: MenuItem[] = [
  {
    id: 'mon',
    day: 'Monday',
    meals: {
      [MealType.BREAKFAST]: ['Idli', 'Sambar', 'Chutney', 'Coffee/Tea'],
      [MealType.LUNCH]: ['Rice', 'Dal Fry', 'Mixed Veg Curry', 'Curd', 'Pickle'],
      [MealType.SNACKS]: ['Onion Pakoda', 'Tea'],
      [MealType.DINNER]: ['Chapati', 'Paneer Butter Masala', 'Rice', 'Rasam', 'Banana']
    }
  },
  {
    id: 'tue',
    day: 'Tuesday',
    meals: {
      [MealType.BREAKFAST]: ['Puri', 'Potato Curry', 'Coffee/Tea'],
      [MealType.LUNCH]: ['Rice', 'Sambar', 'Aloo Fry', 'Curd'],
      [MealType.SNACKS]: ['Biscuits', 'Tea'],
      [MealType.DINNER]: ['Rice', 'Egg Curry', 'Dal', 'Curd']
    }
  },
  {
    id: 'wed',
    day: 'Wednesday',
    meals: {
      [MealType.BREAKFAST]: ['Upma', 'Chutney', 'Coffee/Tea'],
      [MealType.LUNCH]: ['Veg Biryani', 'Raitha', 'Chicken Curry (Non-Veg)', 'Paneer (Veg)'],
      [MealType.SNACKS]: ['Sweet Corn', 'Tea'],
      [MealType.DINNER]: ['Chapati', 'Dal Tadka', 'Rice', 'Curd']
    }
  },
  {
    id: 'thu',
    day: 'Thursday',
    meals: {
      [MealType.BREAKFAST]: ['Dosa', 'Groundnut Chutney', 'Sambar'],
      [MealType.LUNCH]: ['Rice', 'Tomato Dal', 'Ladies Finger Fry', 'Curd'],
      [MealType.SNACKS]: ['Bajji', 'Tea'],
      [MealType.DINNER]: ['Rice', 'Vegetable Kurma', 'Rasam', 'Fruit Salad']
    }
  },
  {
    id: 'fri',
    day: 'Friday',
    meals: {
      [MealType.BREAKFAST]: ['Vada', 'Sambar', 'Chutney'],
      [MealType.LUNCH]: ['Rice', 'Spinach Dal', 'Potato Fry', 'Curd'],
      [MealType.SNACKS]: ['Mysore Bonda', 'Tea'],
      [MealType.DINNER]: ['Chapati', 'Mixed Veg Curry', 'Rice', 'Buttermilk']
    }
  },
  {
    id: 'sat',
    day: 'Saturday',
    meals: {
      [MealType.BREAKFAST]: ['Pongal', 'Chutney', 'Vada'],
      [MealType.LUNCH]: ['Rice', 'Sambar', 'Cabbage Fry', 'Curd'],
      [MealType.SNACKS]: ['Dilpasand', 'Juice'],
      [MealType.DINNER]: ['Special Fried Rice', 'Manchurian', 'Curd']
    }
  },
  {
    id: 'sun',
    day: 'Sunday',
    meals: {
      [MealType.BREAKFAST]: ['Masala Dosa', 'Chutney', 'Sambar'],
      [MealType.LUNCH]: ['Chicken Biryani', 'Paneer Biryani', 'Raitha', 'Sweet'],
      [MealType.SNACKS]: ['Cake', 'Tea'],
      [MealType.DINNER]: ['Rice', 'Rasam', 'Curd', 'Pickle']
    }
  }
];

export const BUS_ROUTES: BusRoute[] = [
  {
    id: 'r1',
    routeNumber: 'R-101',
    destination: 'Guntur City Center',
    stops: ['Main Gate', 'Narakodur', 'Bus Stand', 'Market'],
    departureTime: '17:00'
  },
  {
    id: 'r2',
    routeNumber: 'R-102',
    destination: 'Tenali',
    stops: ['Hostel Block A', 'Vadlamudi', 'Tenali Bus Station'],
    departureTime: '17:15'
  },
  {
    id: 'r3',
    routeNumber: 'R-103',
    destination: 'Vijayawada',
    stops: ['Main Gate', 'Mangalagiri', 'Benz Circle'],
    departureTime: '17:30'
  }
];

export const FEES: Fee[] = [
  {
    id: 'f1',
    title: 'Semester 4 Tuition Fee',
    amount: 45000,
    dueDate: '2024-06-15',
    status: 'PENDING',
    type: 'TUITION'
  },
  {
    id: 'f2',
    title: 'Hostel Fee (Term 2)',
    amount: 32000,
    dueDate: '2024-05-30',
    status: 'OVERDUE',
    type: 'HOSTEL'
  },
  {
    id: 'f3',
    title: 'Regular Exam Fee',
    amount: 1500,
    dueDate: '2024-06-01',
    status: 'PAID',
    type: 'EXAM'
  }
];

export const PORTALS: PortalLink[] = [
  {
    id: 'p1',
    title: 'Student Portal',
    url: '#',
    icon: 'User',
    description: 'Attendance, Marks, Profile'
  },
  {
    id: 'p2',
    title: 'Exam Cell',
    url: '#',
    icon: 'FileText',
    description: 'Schedules, Notifications'
  },
  {
    id: 'p3',
    title: 'Results',
    url: '#',
    icon: 'GraduationCap',
    description: 'Semester Results View'
  },
  {
    id: 'p4',
    title: 'VIMS',
    url: '#',
    icon: 'Globe',
    description: 'Faculty Info & Resources'
  }
];

// System instruction for the AI assistant
export const AI_SYSTEM_INSTRUCTION = `
You are the "VignanHub Assistant", a helpful AI companion for Vignan University students.
You have access to the following current data:
MESS MENU: ${JSON.stringify(MESS_MENU)}
BUS ROUTES: ${JSON.stringify(BUS_ROUTES)}
UPCOMING EVENTS: Exams start June 10th. Fest "Mahotsav" is on July 20th.

Your goal is to answer student queries concisely and accurately based on this data.
If asked about food, check the specific day's menu.
If asked about buses, provide route numbers and times.
If asked about fees, explain generally that they can be paid in the Payments tab.
Keep the tone friendly, encouraging, and academic.
Do not hallucinate facts outside of the provided data or general university knowledge.
`;
