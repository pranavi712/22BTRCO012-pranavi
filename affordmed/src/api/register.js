import { Log } from "../middleware/logger";

export async function registerUser(data) {
  try {
    const response = await fetch("http://20.244.56.144/evaluation-service/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (result.clientID && result.clientSecret) {
      localStorage.setItem("clientID", result.clientID);
      localStorage.setItem("clientSecret", result.clientSecret);
    }

    await Log("frontend", "info", "api", "User registered successfully");
    return result;
  } catch (err) {
    await Log("frontend", "error", "api", "Registration failed");
    throw err;
  }
}
