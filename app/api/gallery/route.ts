import { NextResponse } from "next/server";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  location: string;
  year: number;
  image: string;
  photographer: string;
  description: string;
}

const gallery: GalleryItem[] = [
  {
    id: 1,
    title: "Ancient Temple Architecture",
    category: "Architecture",
    location: "Khajuraho, Madhya Pradesh",
    year: 950,
    image: "/images/gallery/khajuraho.jpg",
    photographer: "Soulful Chronicles Production",
    description:
      "Intricate temple carvings showcasing India's rich architectural heritage.",
  },
  {
    id: 2,
    title: "The Great Fort",
    category: "Kingdoms",
    location: "Chittorgarh, Rajasthan",
    year: 1303,
    image: "/images/gallery/chittorgarh.jpg",
    photographer: "Soulful Chronicles Production",
    description:
      "One of India's largest forts representing Rajput bravery and resilience.",
  },
  {
    id: 3,
    title: "The Sacred River",
    category: "Culture",
    location: "Varanasi, Uttar Pradesh",
    year: 2026,
    image: "/images/gallery/varanasi.jpg",
    photographer: "Soulful Chronicles Production",
    description:
      "Morning rituals along the banks of the River Ganga.",
  },
  {
    id: 4,
    title: "Ancient Manuscripts",
    category: "Archive",
    location: "National Museum",
    year: 2026,
    image: "/images/gallery/manuscripts.jpg",
    photographer: "Soulful Chronicles Production",
    description:
      "Preserved historical manuscripts documenting India's past.",
  },
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const category = searchParams.get("category");
    const search = searchParams.get("search");

    let results = [...gallery];

    if (category) {
      results = results.filter(
        (item) =>
          item.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (search) {
      const query = search.toLowerCase();

      results = results.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }

    return NextResponse.json(
      {
        success: true,
        total: results.length,
        data: results,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Gallery API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch gallery.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const newGalleryItem: GalleryItem = {
      id: gallery.length + 1,
      title: body.title,
      category: body.category,
      location: body.location,
      year: body.year,
      image: body.image,
      photographer: body.photographer,
      description: body.description,
    };

    gallery.push(newGalleryItem);

    return NextResponse.json(
      {
        success: true,
        message: "Gallery item created successfully.",
        data: newGalleryItem,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Gallery POST Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create gallery item.",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const item = gallery.find((g) => g.id === body.id);

    if (!item) {
      return NextResponse.json(
        {
          success: false,
          message: "Gallery item not found.",
        },
        { status: 404 }
      );
    }

    Object.assign(item, body);

    return NextResponse.json(
      {
        success: true,
        message: "Gallery item updated successfully.",
        data: item,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Gallery PUT Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update gallery item.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const id = Number(searchParams.get("id"));

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Gallery item ID is required.",
        },
        { status: 400 }
      );
    }

    const index = gallery.findIndex((item) => item.id === id);

    if (index === -1) {
      return NextResponse.json(
        {
          success: false,
          message: "Gallery item not found.",
        },
        { status: 404 }
      );
    }

    const deletedItem = gallery.splice(index, 1);

    return NextResponse.json(
      {
        success: true,
        message: "Gallery item deleted successfully.",
        data: deletedItem[0],
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Gallery DELETE Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete gallery item.",
      },
      { status: 500 }
    );
  }
}