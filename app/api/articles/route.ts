import { NextResponse } from "next/server";

interface Article {
  id: number;
  slug: string;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  image: string;
  excerpt: string;
}

const articles: Article[] = [
  {
    id: 1,
    slug: "rise-of-the-mauryan-empire",
    title: "The Rise of the Mauryan Empire",
    category: "Ancient India",
    author: "The History Project",
    publishedAt: "2026-07-28",
    readTime: "8 min read",
    image: "/images/articles/mauryan-empire.jpg",
    excerpt:
      "Explore how the Mauryan Empire unified much of the Indian subcontinent and transformed governance, trade, and culture.",
  },
  {
    id: 2,
    slug: "forgotten-kings-of-india",
    title: "Forgotten Kings of India",
    category: "History",
    author: "The History Project",
    publishedAt: "2026-07-27",
    readTime: "10 min read",
    image: "/images/articles/forgotten-kings.jpg",
    excerpt:
      "Discover remarkable rulers whose achievements shaped history but are rarely featured in mainstream narratives.",
  },
  {
    id: 3,
    slug: "the-indus-valley-civilisation",
    title: "The Indus Valley Civilisation",
    category: "Archaeology",
    author: "The History Project",
    publishedAt: "2026-07-26",
    readTime: "12 min read",
    image: "/images/articles/indus-valley.jpg",
    excerpt:
      "An introduction to one of the world's earliest urban civilizations and the mysteries that continue to intrigue researchers.",
  },
];

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message: "Articles fetched successfully.",
      total: articles.length,
      data: articles,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
    }
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const article: Article = {
      id: articles.length + 1,
      slug: body.slug,
      title: body.title,
      category: body.category,
      author: body.author ?? "The History Project",
      publishedAt: new Date().toISOString().split("T")[0],
      readTime: body.readTime ?? "5 min read",
      image: body.image ?? "/images/articles/default.jpg",
      excerpt: body.excerpt,
    };

    articles.push(article);

    return NextResponse.json(
      {
        success: true,
        message: "Article created successfully.",
        data: article,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request body.",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      {
        status: 400,
      }
    );
  }
}