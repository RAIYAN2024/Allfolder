type ServerError = {
  data?: {
    message?: string;
    code?: string;
  };
};

export function isServerError(error: unknown): error is ServerError {
  if (typeof error === "object" && error !== null && "data" in error) {
    const err = error as { data?: unknown };

    if (
      typeof err.data === "object" &&
      err.data !== null &&
      ("message" in err.data || "code" in err.data)
    ) {
      return true;
    }
  }

  return false;
}

export function extractErrorMessage(error: unknown): string {
  if (isServerError(error)) {
    const { message, code } = error.data || {};
    return code ?? message ?? "An unexpected error occurred";
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as any).message === "string"
  ) {
    return (error as any).message;
  }

  return "An unexpected error occurred";
}

export default extractErrorMessage;
