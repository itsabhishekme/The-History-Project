import { NextRequest, NextResponse } from "next/server";

interface HistoricalPerson {
  id: number;
  name: string;
  title: string;
  era: string;
  region: string;
  category: string;
  description: string;
  image: string;
  featured: boolean;
}

const people: HistoricalPerson[] = [
  {
    id: 1,
    name: "Ashoka",
    title: "Mauryan Emperor",
    era: "304–232 BCE",
    region: "Ancient India",
    category: "King",
    description:
      "One of India's greatest emperors, known for embracing Buddhism after the Kalinga War and promoting peace across his empire.",
    image: "/images/people/ashoka.jpg",
    featured: true,
  },
  {
    id: 2,
    name: "Chhatrapati Shivaji Maharaj",
    title: "Founder of the Maratha Empire",
    era: "1630–1680",
    region: "Maharashtra",
    category: "King",
    description:
      "Founded the Maratha Empire and is remembered for military strategy, administration, and fort architecture.",
    image: "/images/people/shivaji.jpg",
    featured: true,
  },
  {
    id: 3,
    name: "Rani Lakshmibai",
    title: "Queen of Jhansi",
    era: "1828–1858",
    region: "Jhansi",
    category: "Queen",
    description:
      "A leading figure of the Indian Rebellion of 1857 and a symbol of courage and resistance.",
    image: "/images/people/rani-lakshmibai.jpg",
    featured: true,
  },
  {
    id: 4,
    name: "Dr. B. R. Ambedkar",
    title: "Architect of the Indian Constitution",
    era: "1891–1956",
    region: "India",
    category: "Leader",
    description:
      "Jurist, economist, social reformer, and principal architect of the Constitution of India.",
    image: "/images/people/ambedkar.jpg",
    featured: true,
  },
];

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      total: people.length,
      data: people,
    },
    {
      status: 200,
    }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const newPerson: HistoricalPerson = {
      id: people.length + 1,
      name: body.name,
      title: body.title,
      era: body.era,
      region: body.region,
      category: body.category,
      description: body.description,
      image: body.image,
      featured: Boolean(body.featured),
    };

    return NextResponse.json(
      {
        success: true,
        message: "Historical person created successfully.",
        data: newPerson,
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