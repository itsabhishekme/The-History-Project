import { NextRequest, NextResponse } from "next/server";

interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
  source: string;
}

/**
 * GET
 * Returns API information.
 */
export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message: "Newsletter API is running.",
      endpoints: {
        POST: "/api/newsletter",
      },
      description:
        "Subscribe users to The History Project newsletter.",
    },
    { status: 200 }
  );
}

/**
 * POST
 * Subscribe a user to the newsletter.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const email = body.email?.trim().toLowerCase();

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is required.",
        },
        { status: 400 }
      );
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    /**
     * Example subscriber object.
     * Replace this section with your database logic.
     */

    const subscriber: NewsletterSubscriber = {
      email,
      subscribedAt: new Date().toISOString(),
      source: "The History Project Website",
    };

    // Example:
    // await prisma.newsletter.create({ data: subscriber });
    // OR
    // await Newsletter.create(subscriber);

    return NextResponse.json(
      {
        success: true,
        message: "Successfully subscribed to our newsletter.",
        data: subscriber,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Newsletter Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE
 * Example unsubscribe endpoint.
 */
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is required.",
        },
        { status: 400 }
      );
    }

    // Example:
    // await prisma.newsletter.delete({
    //   where: { email },
    // });

    return NextResponse.json(
      {
        success: true,
        message: `${email} has been unsubscribed.`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to unsubscribe.",
      },
      { status: 500 }
    );
  }
}