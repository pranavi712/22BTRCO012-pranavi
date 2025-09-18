import { Log } from "../middleware/logger";

export async function getAuthToken(data) {
  try {
    const response = await fetch("http://20.244.56.144/evaluation-service/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (result.accessToken) {
      localStorage.setItem("accessToken", result.accessToken);
    }

    await Log("frontend", "info", "api", "Auth token received");
    return result;
  } catch (err) {
    await Log("frontend", "error", "api", "Auth token request failed");
    throw err;
  }
}
