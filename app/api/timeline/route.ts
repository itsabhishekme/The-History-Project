import { NextResponse } from "next/server";

interface TimelineEvent {
  id: number;
  year: string;
  title: string;
  description: string;
  category: string;
  location: string;
}

const timeline: TimelineEvent[] = [
  {
    id: 1,
    year: "3300–1300 BCE",
    title: "Indus Valley Civilization",
    description:
      "One of the world's earliest urban civilizations flourished across northwestern South Asia.",
    category: "Ancient Civilization",
    location: "Harappa & Mohenjo-daro",
  },
  {
    id: 2,
    year: "322 BCE",
    title: "Maurya Empire Founded",
    description:
      "Chandragupta Maurya established the Maurya Empire, unifying much of the Indian subcontinent.",
    category: "Empire",
    location: "Pataliputra",
  },
  {
    id: 3,
    year: "268 BCE",
    title: "Reign of Ashoka",
    description:
      "Emperor Ashoka expanded the Maurya Empire and promoted peace after the Kalinga War.",
    category: "Empire",
    location: "India",
  },
  {
    id: 4,
    year: "320 CE",
    title: "Gupta Empire",
    description:
      "The Gupta period is often called the Golden Age of India because of its advances in science, mathematics, literature, and art.",
    category: "Golden Age",
    location: "Northern India",
  },
  {
    id: 5,
    year: "1206 CE",
    title: "Delhi Sultanate",
    description:
      "The Delhi Sultanate marked a significant political era in medieval India.",
    category: "Medieval",
    location: "Delhi",
  },
  {
    id: 6,
    year: "1526 CE",
    title: "Mughal Empire",
    description:
      "Babur established the Mughal Empire after the First Battle of Panipat.",
    category: "Empire",
    location: "Panipat",
  },
  {
    id: 7,
    year: "1674 CE",
    title: "Coronation of Shivaji Maharaj",
    description:
      "Shivaji Maharaj was crowned as the founder of the Maratha Kingdom.",
    category: "Kingdom",
    location: "Raigad Fort",
  },
  {
    id: 8,
    year: "1857",
    title: "Indian Rebellion",
    description:
      "A major uprising against the East India Company marked an important chapter in India's history.",
    category: "Freedom Movement",
    location: "India",
  },
  {
    id: 9,
    year: "1947",
    title: "India Becomes Independent",
    description:
      "India gained independence from British rule on 15 August 1947.",
    category: "Modern India",
    location: "New Delhi",
  },
];

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message: "Timeline fetched successfully.",
      total: timeline.length,
      data: timeline,
    },
    {
      status: 200,
    }
  );
}