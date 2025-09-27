import { NextRequest, NextResponse } from "next/server";
import { handleError } from "@/utils/errorHandler";

export async function GET(req: NextRequest) {
  try {
    const res = await fetch("https://api.api-ninjas.com/v1/quotes", {
      headers: {
        "x-api-key": process.env.API_NINJAS_KEY || "",
      },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch quote");
    }

    const data = await res.json();
    return NextResponse.json(data[0]);
  }
  catch (error) {
    return handleError(error);
  }
}