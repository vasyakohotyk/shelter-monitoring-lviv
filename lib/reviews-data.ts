export interface Review {
  id: string;
  shelterId: string;
  author: string;
  rating: number;
  comment: string;
  commentUk: string;
  timestamp: string;
  helpful: number;
}

export const reviews: Review[] = [
  // Central Station Shelter (id: 1)
  {
    id: "r1",
    shelterId: "1",
    author: "Марія К.",
    rating: 5,
    comment: "Well organized shelter with all necessary amenities. Staff is very helpful.",
    commentUk: "Добре організоване укриття з усіма необхідними зручностями. Персонал дуже допомагає.",
    timestamp: "2024-01-14T16:30:00Z",
    helpful: 24,
  },
  {
    id: "r2",
    shelterId: "1",
    author: "Олександр П.",
    rating: 4,
    comment: "Good shelter, but can get crowded during peak times.",
    commentUk: "Гарне укриття, але може бути переповнене в години пік.",
    timestamp: "2024-01-12T09:15:00Z",
    helpful: 15,
  },
  {
    id: "r3",
    shelterId: "1",
    author: "Анна Т.",
    rating: 5,
    comment: "Phone charging stations are a lifesaver. Clean and well-maintained.",
    commentUk: "Станції зарядки телефонів - це порятунок. Чисто та доглянуто.",
    timestamp: "2024-01-10T14:45:00Z",
    helpful: 31,
  },
  
  // Opera House Basement (id: 2)
  {
    id: "r4",
    shelterId: "2",
    author: "Іван М.",
    rating: 3,
    comment: "Historic building but accessibility could be improved.",
    commentUk: "Історична будівля, але доступність можна покращити.",
    timestamp: "2024-01-11T20:00:00Z",
    helpful: 8,
  },
  
  // Lviv Polytechnic (id: 4)
  {
    id: "r5",
    shelterId: "4",
    author: "Софія Л.",
    rating: 5,
    comment: "Excellent shelter with WiFi. Students help organize everything perfectly.",
    commentUk: "Чудове укриття з WiFi. Студенти допомагають все чудово організувати.",
    timestamp: "2024-01-13T11:30:00Z",
    helpful: 42,
  },
  {
    id: "r6",
    shelterId: "4",
    author: "Дмитро В.",
    rating: 5,
    comment: "Large capacity and very well organized. Highly recommend.",
    commentUk: "Велика місткість і дуже добре організовано. Дуже рекомендую.",
    timestamp: "2024-01-14T08:00:00Z",
    helpful: 28,
  },
  
  // Shopping Center Forum (id: 5)
  {
    id: "r7",
    shelterId: "5",
    author: "Тетяна Р.",
    rating: 4,
    comment: "Convenient location and good facilities. Restrooms are a plus.",
    commentUk: "Зручне розташування та хороші умови. Туалети - це плюс.",
    timestamp: "2024-01-09T17:20:00Z",
    helpful: 19,
  },
  
  // Hospital No. 5 (id: 6)
  {
    id: "r8",
    shelterId: "6",
    author: "Микола Б.",
    rating: 5,
    comment: "Medical staff on site is reassuring. Best shelter for families with elderly.",
    commentUk: "Медичний персонал на місці - це заспокоює. Найкраще укриття для сімей з літніми людьми.",
    timestamp: "2024-01-12T21:45:00Z",
    helpful: 37,
  },
  
  // Victoria Gardens (id: 10)
  {
    id: "r9",
    shelterId: "10",
    author: "Катерина З.",
    rating: 5,
    comment: "Children's area is amazing! Kids stayed calm during the alert.",
    commentUk: "Дитяча зона чудова! Діти залишалися спокійними під час тривоги.",
    timestamp: "2024-01-14T13:00:00Z",
    helpful: 56,
  },
  {
    id: "r10",
    shelterId: "10",
    author: "Павло Г.",
    rating: 4,
    comment: "Well equipped but gets crowded on weekends.",
    commentUk: "Добре обладнане, але на вихідних буває переповнене.",
    timestamp: "2024-01-08T16:30:00Z",
    helpful: 12,
  },
  
  // Pidzamche Civil Defense (id: 11)
  {
    id: "r11",
    shelterId: "11",
    author: "Олена Ш.",
    rating: 4,
    comment: "New shelter with good facilities. Food storage area is helpful.",
    commentUk: "Нове укриття з хорошими умовами. Зона зберігання їжі дуже корисна.",
    timestamp: "2024-01-13T19:00:00Z",
    helpful: 21,
  },
  
  // Rynok Square (id: 9)
  {
    id: "r12",
    shelterId: "9",
    author: "Віктор Н.",
    rating: 3,
    comment: "Historic underground passages. Interesting but not very accessible.",
    commentUk: "Історичні підземні ходи. Цікаво, але не дуже доступно.",
    timestamp: "2024-01-11T12:15:00Z",
    helpful: 14,
  },
  
  // Ivan Franko Park (id: 3)
  {
    id: "r13",
    shelterId: "3",
    author: "Юлія Д.",
    rating: 4,
    comment: "Great location in the park. Ramp access is helpful.",
    commentUk: "Чудове розташування в парку. Пандус дуже допомагає.",
    timestamp: "2024-01-10T10:30:00Z",
    helpful: 18,
  },
];

export function getReviewsForShelter(shelterId: string): Review[] {
  return reviews.filter((r) => r.shelterId === shelterId).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}

export function getAverageRating(shelterId: string): number {
  const shelterReviews = reviews.filter((r) => r.shelterId === shelterId);
  if (shelterReviews.length === 0) return 0;
  const sum = shelterReviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / shelterReviews.length) * 10) / 10;
}

export function getReviewCount(shelterId: string): number {
  return reviews.filter((r) => r.shelterId === shelterId).length;
}
