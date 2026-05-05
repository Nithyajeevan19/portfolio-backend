import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

app.post("/contact", async (req, res) => {
  try {
    const { name, email, project_scope, budget, message } = req.body;

    const response = await resend.emails.send({
      from: "Forma Forge <onboarding@resend.dev>",
      to: [process.env.TO_EMAIL],
      subject: "New Client Inquiry 🚀",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>New Client Inquiry 🚀</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Service:</strong> ${project_scope}</p>
          <p><strong>Budget:</strong> ${budget}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
          <hr/>
          <p>Submitted At: ${new Date().toLocaleString()}</p>
        </div>
      `,
    });

    res.json({ success: true, data: response });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));