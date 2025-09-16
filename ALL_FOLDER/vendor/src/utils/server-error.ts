type ServerError = {
  data?: {
    message?: string;
    messageKey?: string;
  };
};

export function isServerError(error: unknown): error is ServerError {
  if (typeof error === "object" && error !== null && "data" in error) {
    const err = error as { data?: unknown };

    if (
      typeof err.data === "object" &&
      err.data !== null &&
      ("message" in err.data || "messageKey" in err.data)
    ) {
      return true;
    }
  }

  return false;
}

export function extractErrorMessage(error: unknown): string {
  if (isServerError(error)) {
    const { message, messageKey } = error.data || {};
    return messageKey ?? message ?? "An unexpected error occurred";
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
