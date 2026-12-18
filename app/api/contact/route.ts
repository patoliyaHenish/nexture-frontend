import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, company, phone, email, service, message } = await req.json();

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;

    if (!gmailUser || !gmailPass) {
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const recipientEmail =
      email && email !== "Not provided" ? email : "henishpatoliya1@gmail.com";

    await transporter.sendMail({
      from: `"Nexture Industries Website" <${gmailUser}>`,
      to: recipientEmail,
      replyTo: email && email !== "Not provided" ? email : undefined,
      subject: `New Inquiry from ${name} (${company})`,
      html: `
        <h2>New Website Inquiry — Nexture Industries Co.</h2>
        <p><strong>Full Name:</strong> ${name}</p>
        <p><strong>Company Name:</strong> ${company}</p>
        <p><strong>Phone Number:</strong> ${phone}</p>
        <p><strong>Email ID:</strong> ${email || "Not provided"}</p>
        <p><strong>Service Required:</strong> ${service}</p>
        <p><strong>Message / Requirements:</strong></p>
        <p>${String(message).replace(/\n/g, "<br/>")}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    const message =
      err instanceof Error ? err.message : "Failed to send email.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
