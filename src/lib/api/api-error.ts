import { NextResponse } from "next/server";
import { ZodError } from "zod";

export class ApiError {
  static badRequest(
    message = "Bad request.",
    errors?: unknown
  ) {
    return NextResponse.json(
      {
        success: false,
        message,
        errors,
      },
      {
        status: 400,
      }
    );
  }

  static unauthorized(
    message = "Unauthorized."
  ) {
    return NextResponse.json(
      {
        success: false,
        message,
      },
      {
        status: 401,
      }
    );
  }

  static forbidden(
    message = "Forbidden."
  ) {
    return NextResponse.json(
      {
        success: false,
        message,
      },
      {
        status: 403,
      }
    );
  }

  static notFound(
    message = "Resource not found."
  ) {
    return NextResponse.json(
      {
        success: false,
        message,
      },
      {
        status: 404,
      }
    );
  }

  static conflict(
    message = "Conflict."
  ) {
    return NextResponse.json(
      {
        success: false,
        message,
      },
      {
        status: 409,
      }
    );
  }

  static validation(error: ZodError) {
    return NextResponse.json(
      {
        success: false,
        message: "Validation failed.",
        errors: error.flatten(),
      },
      {
        status: 422,
      }
    );
  }

  static internal(
    message = "Internal server error."
  ) {
    return NextResponse.json(
      {
        success: false,
        message,
      },
      {
        status: 500,
      }
    );
  }
}