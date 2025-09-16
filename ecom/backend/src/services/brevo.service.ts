import axios from "axios";

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const EMAIL_SENDER = process.env.BREVO_EMAIL_SENDER!;
const SMS_SENDER = process.env.BREVO_SMS_SENDER!;

export async function sendEmail(to: string, otp: string) {
  await axios.post(
    "https://api.brevo.com/v3/smtp/email",
    {
      sender: { name: "elight", email: EMAIL_SENDER },
      to: [{ email: to }],
      subject: "Your OTP Code",
      htmlContent: `<p>Your OTP is <strong>${otp}</strong>. Expires in 10 minutes.</p>`,
    },
    {
      headers: {
        "api-key": BREVO_API_KEY,
        "Content-Type": "application/json",
      },
    }
  );
}
export async function sendSMS(phone: string, otp: string) {
  try {
    const response = await axios.post(
      "https://api.brevo.com/v3/transactionalSMS/send", // Correct endpoint
      {
        sender: SMS_SENDER, // Your Brevo-approved sender ID
        recipient: phone, // E.164 format: +8801302189451
        content: `Your OTP code is ${otp}. Expires in 10 minutes.`,
      },
      {
        headers: {
          "api-key": BREVO_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );
    console.log("SMS sent:", response.data);
  } catch (error: any) {
    console.error("Brevo SMS error:", error.response?.data || error.message);
  }
}
