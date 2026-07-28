import { NextRequest, NextResponse } from "next/server";

interface SearchResult {
  id: string;
  title: string;
  category: string;
  slug: string;
  description: string;
}

const searchData: SearchResult[] = [
  {
    id: "1",
    title: "The Rise of the Maurya Empire",
    category: "Documentary",
    slug: "/documentaries/maurya-empire",
    description:
      "Discover the rise of Chandragupta Maurya and the foundation of one of India's greatest empires.",
  },
  {
    id: "2",
    title: "Emperor Ashoka",
    category: "History",
    slug: "/history/emperor-ashoka",
    description:
      "Explore the transformation of Ashoka from conqueror to advocate of peace.",
  },
  {
    id: "3",
    title: "Chhatrapati Shivaji Maharaj",
    category: "People",
    slug: "/people/chhatrapati-shivaji-maharaj",
    description:
      "The life, military strategy, and legacy of the founder of the Maratha Empire.",
  },
  {
    id: "4",
    title: "The Vijayanagara Kingdom",
    category: "Kingdom",
    slug: "/kingdoms/vijayanagara",
    description:
      "A journey through the history, architecture, and cultural achievements of Vijayanagara.",
  },
  {
    id: "5",
    title: "Ancient India Timeline",
    category: "Timeline",
    slug: "/timeline/ancient-india",
    description:
      "An interactive timeline covering major events from ancient Indian civilization.",
  },
  {
    id: "6",
    title: "Indus Valley Civilization",
    category: "Article",
    slug: "/articles/indus-valley-civilization",
    description:
      "Understanding one of the world's earliest urban civilizations.",
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const query = searchParams.get("q")?.trim().toLowerCase() || "";

    if (!query) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a search query using ?q=keyword",
          results: [],
        },
        { status: 400 }
      );
    }

    const results = searchData.filter((item) => {
      return (
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    });

    return NextResponse.json(
      {
        success: true,
        query,
        total: results.length,
        results,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Search API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const query = body.query?.trim().toLowerCase() || "";

    if (!query) {
      return NextResponse.json(
        {
          success: false,
          message: "Search query is required.",
        },
        { status: 400 }
      );
    }

    const results = searchData.filter((item) => {
      return (
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    });

    return NextResponse.json(
      {
        success: true,
        query,
        total: results.length,
        results,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Search API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Invalid request body.",
      },
      { status: 400 }
    );
  }
}