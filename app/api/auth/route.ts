import { NextRequest, NextResponse } from "next/server";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message: "Authentication API is running.",
      timestamp: new Date().toISOString(),
      endpoints: {
        login: "/api/auth",
        logout: "/api/auth",
        profile: "/api/auth",
      },
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and password are required.",
        },
        { status: 400 }
      );
    }

    // Demo authentication
    if (
      email === "admin@historyproject.com" &&
      password === "admin123"
    ) {
      const user: User = {
        id: 1,
        name: "Administrator",
        email,
        role: "admin",
      };

      return NextResponse.json(
        {
          success: true,
          message: "Login successful.",
          token: "demo-jwt-token-123456789",
          user,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Invalid email or password.",
      },
      { status: 401 }
    );
  } catch (error) {
    console.error("POST /api/auth error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error.",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    return NextResponse.json(
      {
        success: true,
        message: "Profile updated successfully.",
        data: body,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT /api/auth error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update profile.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  return NextResponse.json(
    {
      success: true,
      message: "Logout successful.",
    },
    { status: 200 }
  );
}