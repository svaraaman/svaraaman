import { NextResponse } from "next/server";

export class ApiResponse {
  static success<T>(
    data: T,
    message = "Success",
    status = 200
  ) {
    return NextResponse.json(
      {
        success: true,
        message,
        data,
      },
      { status }
    );
  }

  static created<T>(
    data: T,
    message = "Created successfully."
  ) {
    return this.success(data, message, 201);
  }

  static noContent() {
    return new NextResponse(null, {
      status: 204,
    });
  }
}