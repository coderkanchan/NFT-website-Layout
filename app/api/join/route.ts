import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectDB } from "@/lib/db";
import Join from "@/models/join";

const EMAIL_USER = process.env.EMAIL_USER!;
const EMAIL_PASS = process.env.EMAIL_PASS!;
const TO_EMAIL = process.env.TO_EMAIL!;

export async function POST(req: Request) {
  try {
    // 1️⃣ Connect to database (reusable function)
    await connectDB();

    // 2️⃣ Read form data
    const body = await req.json();

    // 3️⃣ Save to database using your model
    await Join.create(body);

    // 4️⃣ Setup mail transport
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    });

    // 5️⃣ Send notification email
    await transporter.sendMail({
      from: EMAIL_USER,
      to: TO_EMAIL,
      subject: "New Join Us Submission",
      text: 
`Name: ${body.name}
Email: ${body.email}
Role: ${body.role}
Message: ${body.message}`,
    });

    // 6️⃣ Return success
    return NextResponse.json({ msg: "Form submitted successfully!" });
  } catch (error) {
    console.log("Join API Error:", error);
    return NextResponse.json({ msg: "Server error" }, { status: 500 });
  }
}
