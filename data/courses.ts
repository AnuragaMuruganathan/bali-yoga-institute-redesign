export type Course = {
  slug: string;
  hours: string;
  title: string;
  cardTitle: string;
  duration: string;
  level: string;
  price: string;
  summary: string;
  image: string;
  focus: string;
};

export const courses: Course[] = [
  {
    slug: "100-hour",
    hours: "100 Hour",
    title: "100 Hour Yoga Teacher Training in Bali",
    cardTitle: "100 Hour Teacher Training",
    duration: "11 days",
    level: "Beginner",
    price: "$1,249",
    summary: "Build a stronger personal practice and explore the foundations of teaching.",
    image: "100-hour",
    focus: "A focused foundation for new practitioners and aspiring teachers.",
  },
  {
    slug: "200-hour",
    hours: "200 Hour",
    title: "200 Hour Yoga Teacher Training in Bali",
    cardTitle: "200 Hour Teacher Training",
    duration: "21 days",
    level: "Intermediate",
    price: "$1,899",
    summary: "Develop practical teaching skills alongside philosophy, anatomy and alignment.",
    image: "200-hour",
    focus: "A comprehensive foundation for confident, responsible teaching.",
  },
  {
    slug: "300-hour",
    hours: "300 Hour",
    title: "300 Hour Yoga Teacher Training in Bali",
    cardTitle: "300 Hour Teacher Training",
    duration: "25 days",
    level: "Pre-Advanced",
    price: "$2,549",
    summary: "Refine your practice, teaching approach and understanding through advanced study.",
    image: "300-hour",
    focus: "Advanced development for teachers ready to deepen their knowledge.",
  },
  {
    slug: "500-hour",
    hours: "500 Hour",
    title: "500 Hour Yoga Teacher Training in Bali",
    cardTitle: "500 Hour Teacher Training",
    duration: "46 days",
    level: "Advanced",
    price: "$4,499",
    summary: "Continue your development through an extended, immersive training journey.",
    image: "500-hour",
    focus: "An extended path for comprehensive personal and professional study.",
  },
];

export const getCourse = (slug: string) => courses.find((course) => course.slug === slug);
