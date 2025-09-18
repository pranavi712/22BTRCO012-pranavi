import { Log } from "../middleware/logger";

export async function shortenUrl(originalUrl, expiryMinutes = 10) {
  try {
    const shortUrl = "http://short.ly/" + Math.random().toString(36).substring(7);

    await Log("frontend", "info", "api", "URL shortened");
    return { originalUrl, shortUrl, expiryMinutes };
  } catch (err) {
    await Log("frontend", "error", "api", "Shorten URL failed");
    throw err;
  }
}
