import { NextRequest, NextResponse } from "next/server";

interface Documentary {
  id: number;
  title: string;
  slug: string;
  category: string;
  year: number;
  duration: string;
  language: string;
  director: string;
  production: string;
  description: string;
  featured: boolean;
  thumbnail: string;
  trailer: string;
}

const documentaries: Documentary[] = [
  {
    id: 1,
    title: "The Rise of the Mauryan Empire",
    slug: "rise-of-the-mauryan-empire",
    category: "History",
    year: 2026,
    duration: "1h 32m",
    language: "English",
    director: "Soulful Chronicles Production",
    production: "Soulful Chronicles Production",
    description:
      "Discover the rise of one of the greatest empires in Indian history through research, archaeology, and cinematic storytelling.",
    featured: true,
    thumbnail: "/images/documentaries/mauryan-empire.jpg",
    trailer: "https://youtube.com",
  },
  {
    id: 2,
    title: "Forgotten Kingdoms of India",
    slug: "forgotten-kingdoms-of-india",
    category: "Documentary",
    year: 2026,
    duration: "58m",
    language: "English",
    director: "Soulful Chronicles Production",
    production: "Soulful Chronicles Production",
    description:
      "An exploration of India's lesser-known kingdoms and the rulers who shaped history.",
    featured: false,
    thumbnail: "/images/documentaries/forgotten-kingdoms.jpg",
    trailer: "https://youtube.com",
  },
  {
    id: 3,
    title: "Echoes of Ancient Civilizations",
    slug: "echoes-of-ancient-civilizations",
    category: "Ancient History",
    year: 2026,
    duration: "1h 15m",
    language: "English",
    director: "Soulful Chronicles Production",
    production: "Soulful Chronicles Production",
    description:
      "Journey through ancient civilizations, archaeological discoveries, and the origins of culture.",
    featured: true,
    thumbnail: "/images/documentaries/ancient-civilizations.jpg",
    trailer: "https://youtube.com",
  },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const featured = searchParams.get("featured");
  const category = searchParams.get("category");
  const slug = searchParams.get("slug");

  let results = documentaries;

  if (featured === "true") {
    results = results.filter((item) => item.featured);
  }

  if (category) {
    results = results.filter(
      (item) =>
        item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (slug) {
    const documentary = documentaries.find(
      (item) => item.slug === slug
    );

    if (!documentary) {
      return NextResponse.json(
        {
          success: false,
          message: "Documentary not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: documentary,
    });
  }

  return NextResponse.json({
    success: true,
    total: results.length,
    data: results,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const newDocumentary: Documentary = {
      id: documentaries.length + 1,
      title: body.title,
      slug: body.slug,
      category: body.category,
      year: body.year,
      duration: body.duration,
      language: body.language,
      director: body.director,
      production: body.production,
      description: body.description,
      featured: body.featured ?? false,
      thumbnail: body.thumbnail,
      trailer: body.trailer,
    };

    documentaries.push(newDocumentary);

    return NextResponse.json(
      {
        success: true,
        message: "Documentary created successfully.",
        data: newDocumentary,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request body.",
      },
      { status: 400 }
    );
  }
}