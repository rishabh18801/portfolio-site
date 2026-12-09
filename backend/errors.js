/* The backend never imports a web framework, so it signals failure by throwing.
   The adapter in frontend/app/api turns these into HTTP responses. */

export class HttpError extends Error {
  constructor(status, message, extra = {}) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    Object.assign(this, extra);
  }
}

export const badRequest = (message, extra) => new HttpError(400, message, extra);
export const unauthorized = (message = "Sign in to make this change.") => new HttpError(401, message);
export const notFound = (message) => new HttpError(404, message);
export const conflict = (message) => new HttpError(409, message);
export const tooLarge = (message) => new HttpError(413, message);
export const unsupported = (message) => new HttpError(415, message);
export const tooMany = (message) => new HttpError(429, message);
