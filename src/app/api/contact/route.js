import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { sendAdminEmail, sendAutoReply } from "@/lib/sendEmail";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const body = await req.json();
    const { token, ...formData } = body;

    // 1️⃣ Verify reCAPTCHA
    const recaptchaRes = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
        cache: "no-store",
      }
    );

    const recaptchaData = await recaptchaRes.json();

    if (!recaptchaData.success || recaptchaData.score < 0.5) {
      return new Response("Spam detected", { status: 403 });
    }

    // 2️⃣ Save to MongoDB
    await connectDB();
    await Contact.create(formData);

    // 3️⃣ Send emails
    await sendAdminEmail(formData);
    await sendAutoReply(formData);

    return Response.json({ success: true });
  } catch (err) {
    console.error("CONTACT API ERROR:", err);
    return new Response("Server Error", { status: 500 });
  }
}











// import { connectDB } from "@/lib/mongodb";
// import Contact from "@/models/Contact";
// import { sendAdminEmail, sendAutoReply } from "@/lib/sendEmail";

// export async function POST(req) {
//   try {
//     const body = await req.json();
//     const { token, ...formData } = body;

//     // 1️⃣ Verify reCAPTCHA
//     const recaptchaRes = await fetch(
//       `https://www.google.com/recaptcha/api/siteverify`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
//       }
//     );

//     const recaptchaData = await recaptchaRes.json();
//     if (!recaptchaData.success || recaptchaData.score < 0.5) {
//       return new Response("Spam detected", { status: 403 });
//     }

//     // 2️⃣ Save to MongoDB
//     await connectDB();
//     await Contact.create(formData);

//     // 3️⃣ Send emails
//     await sendAdminEmail(formData);
//     await sendAutoReply(formData);

//     return Response.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     return new Response("Server Error", { status: 500 });
//   }
// }

