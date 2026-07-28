import { NextResponse } from "next/server";

interface Kingdom {
  id: number;
  name: string;
  dynasty: string;
  period: string;
  capital: string;
  region: string;
  founder: string;
  description: string;
  status: "Ancient" | "Medieval" | "Early Modern";
}

const kingdoms: Kingdom[] = [
  {
    id: 1,
    name: "Maurya Empire",
    dynasty: "Maurya",
    period: "322 BCE – 185 BCE",
    capital: "Pataliputra",
    region: "Indian Subcontinent",
    founder: "Chandragupta Maurya",
    description:
      "The first large empire to unify much of the Indian subcontinent. It reached its greatest extent under Emperor Ashoka.",
    status: "Ancient",
  },
  {
    id: 2,
    name: "Gupta Empire",
    dynasty: "Gupta",
    period: "319 CE – 550 CE",
    capital: "Pataliputra",
    region: "Northern India",
    founder: "Sri Gupta",
    description:
      "Known as India's Golden Age for remarkable achievements in science, mathematics, literature, art, and philosophy.",
    status: "Ancient",
  },
  {
    id: 3,
    name: "Chola Empire",
    dynasty: "Chola",
    period: "848 CE – 1279 CE",
    capital: "Thanjavur",
    region: "Southern India",
    founder: "Vijayalaya Chola",
    description:
      "A powerful maritime empire famous for naval strength, temple architecture, and trade across Southeast Asia.",
    status: "Medieval",
  },
  {
    id: 4,
    name: "Vijayanagara Empire",
    dynasty: "Sangama",
    period: "1336 CE – 1646 CE",
    capital: "Hampi",
    region: "South India",
    founder: "Harihara I & Bukka Raya I",
    description:
      "One of the greatest South Indian empires, celebrated for architecture, commerce, and cultural development.",
    status: "Medieval",
  },
  {
    id: 5,
    name: "Maratha Empire",
    dynasty: "Bhonsle",
    period: "1674 CE – 1818 CE",
    capital: "Raigad",
    region: "Western India",
    founder: "Chhatrapati Shivaji Maharaj",
    description:
      "A major power that challenged Mughal dominance and expanded across large parts of the Indian subcontinent.",
    status: "Early Modern",
  },
];

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message: "Kingdoms fetched successfully.",
      total: kingdoms.length,
      data: kingdoms,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const newKingdom: Kingdom = {
      id: kingdoms.length + 1,
      name: body.name,
      dynasty: body.dynasty,
      period: body.period,
      capital: body.capital,
      region: body.region,
      founder: body.founder,
      description: body.description,
      status: body.status,
    };

    kingdoms.push(newKingdom);

    return NextResponse.json(
      {
        success: true,
        message: "Kingdom created successfully.",
        data: newKingdom,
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

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const index = kingdoms.findIndex((item) => item.id === body.id);

    if (index === -1) {
      return NextResponse.json(
        {
          success: false,
          message: "Kingdom not found.",
        },
        { status: 404 }
      );
    }

    kingdoms[index] = {
      ...kingdoms[index],
      ...body,
    };

    return NextResponse.json(
      {
        success: true,
        message: "Kingdom updated successfully.",
        data: kingdoms[index],
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update kingdom.",
      },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    const index = kingdoms.findIndex((item) => item.id === id);

    if (index === -1) {
      return NextResponse.json(
        {
          success: false,
          message: "Kingdom not found.",
        },
        { status: 404 }
      );
    }

    const deleted = kingdoms.splice(index, 1);

    return NextResponse.json(
      {
        success: true,
        message: "Kingdom deleted successfully.",
        data: deleted[0],
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete kingdom.",
      },
      { status: 400 }
    );
  }
}