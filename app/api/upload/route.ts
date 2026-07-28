import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "video/mp4",
  "video/webm",
  "application/pdf",
];

export async function GET() {
  return NextResponse.json({
    success: true,
    endpoint: "/api/upload",
    method: ["POST"],
    maxFileSize: "50 MB",
    allowedTypes: ALLOWED_TYPES,
    message: "Upload API is ready.",
  });
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message: "No file uploaded.",
        },
        {
          status: 400,
        }
      );
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        {
          success: false,
          message: "Unsupported file type.",
        },
        {
          status: 415,
        }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "File exceeds 50 MB limit.",
        },
        {
          status: 413,
        }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // TODO:
    // Upload buffer to:
    // - AWS S3
    // - Cloudinary
    // - Firebase Storage
    // - Azure Blob Storage
    // - Google Cloud Storage

    return NextResponse.json({
      success: true,
      message: "File validated successfully.",
      file: {
        name: file.name,
        type: file.type,
        size: file.size,
        lastModified: file.lastModified,
        uploadedAt: new Date().toISOString(),
        bufferSize: buffer.length,
      },
    });
  } catch (error) {
    console.error("Upload Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE() {
  return NextResponse.json({
    success: true,
    message: "Delete endpoint is ready.",
  });
}