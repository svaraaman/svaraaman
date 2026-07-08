import { NextRequest, NextResponse } from "next/server";

import { aiService } from "@/lib/ai/service";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const analysis = await aiService.analyze({
      description: body.description,
    });

    return NextResponse.json(analysis);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to analyze report",
      },
      {
        status: 500,
      }
    );
  }
}