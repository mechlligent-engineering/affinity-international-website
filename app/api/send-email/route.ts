import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const {
      full_name,
      company,
      email,
      phone,
      country,
      product_category,
      quantity,
      message,
      file_url,
    } = await request.json();

    const data = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "autobahnfahrenapp@gmail.com",
      subject: `New Enquiry from ${full_name}`,

      html: `
        <h2>New Website Enquiry</h2>

        <p><strong>Name:</strong> ${full_name}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Country:</strong> ${country}</p>
        <p><strong>Product Category:</strong> ${product_category}</p>
        <p><strong>Quantity:</strong> ${quantity}</p>

        <h3>Requirement</h3>

        <p>${message}</p>

        ${
          file_url
            ? `<p><a href="${file_url}">Download Uploaded File</a></p>`
            : ""
        }
      `,
    });

    return NextResponse.json(data);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Email failed" },
      { status: 500 }
    );
  }
}