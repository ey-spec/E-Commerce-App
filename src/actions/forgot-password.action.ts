"use server";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1/auth";

type ActionResult = { status: "success" | "fail" | "error"; message: string };

async function send(
  method: "POST" | "PUT",
  path: string,
  body: object,
  okMessage: string,
): Promise<ActionResult> {
  try {
    const res = await fetch(`${BASE_URL}/${path}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const json = await res.json();
    if (!res.ok) {
      return {
        status: "fail",
        message: json.message ?? "Something went wrong",
      };
    }
    return { status: "success", message: okMessage };
  } catch {
    return { status: "error", message: "Network error, try again" };
  }
}

export async function sendResetCode(email: string) {
  return send("POST", "forgotPasswords", { email }, "Reset code sent");
}

export async function verifyResetCode(resetCode: string) {
  return send("POST", "verifyResetCode", { resetCode }, "Code verified");
}

export async function resetPassword(email: string, newPassword: string) {
  return send(
    "PUT",
    "resetPassword",
    { email, newPassword },
    "Password reset successfully",
  );
}