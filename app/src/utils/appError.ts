// An error whose message is meant for the user: thrown already translated, shown as-is by
// mutationErrorMessage. Raw library errors are not (they fall back to a generic message).
export class AppError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AppError";
  }
}
