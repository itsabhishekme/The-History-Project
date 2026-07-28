import { NextRequest, NextResponse } from "next/server";

interface HistoryRecord {
  id: number;
  title: string;
  period: string;
  category: string;
  location: string;
  year: string;
  description: string;
  image: string;
}

const historyData: HistoryRecord[] = [
  {
    id: 1,
    title: "Indus Valley Civilization",
    period: "Ancient India",
    category: "Civilization",
    location: "Harappa & Mohenjo-daro",
    year: "3300–1300 BCE",
    description:
      "One of the world's earliest urban civilizations known for planned cities, drainage systems, and trade.",
    image: "/images/history/indus-valley.jpg",
  },
  {
    id: 2,
    title: "Maurya Empire",
    period: "Ancient India",
    category: "Empire",
    location: "Pataliputra",
    year: "322–185 BCE",
    description:
      "Founded by Chandragupta Maurya, the empire unified much of the Indian subcontinent.",
    image: "/images/history/maurya-empire.jpg",
  },
  {
    id: 3,
    title: "Gupta Empire",
    period: "Classical India",
    category: "Empire",
    location: "Northern India",
    year: "320–550 CE",
    description:
      "Often called the Golden Age of India for achievements in science, mathematics, literature, and art.",
    image: "/images/history/gupta-empire.jpg",
  },
  {
    id: 4,
    title: "Vijayanagara Empire",
    period: "Medieval India",
    category: "Kingdom",
    location: "Hampi",
    year: "1336–1646",
    description:
      "A powerful South Indian empire celebrated for architecture, trade, and culture.",
    image: "/images/history/vijayanagara.jpg",
  },
  {
    id: 5,
    title: "Indian Independence",
    period: "Modern India",
    category: "Freedom Movement",
    location: "India",
    year: "1947",
    description:
      "India gained independence after a long struggle involving numerous leaders and movements.",
    image: "/images/history/independence.jpg",
  },
];

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      total: historyData.length,
      data: historyData,
      message: "History records fetched successfully.",
    },
    {
      status: 200,
    }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const newRecord: HistoryRecord = {
      id: historyData.length + 1,
      title: body.title,
      period: body.period,
      category: body.category,
      location: body.location,
      year: body.year,
      description: body.description,
      image: body.image,
    };

    historyData.push(newRecord);

    return NextResponse.json(
      {
        success: true,
        message: "History record created successfully.",
        data: newRecord,
      },
      {
        status: 201,
      }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request body.",
      },
      {
        status: 400,
      }
    );
  }
}