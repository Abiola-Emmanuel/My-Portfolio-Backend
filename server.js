import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { sendCollaborationEmails } from './mail.js';

dotenv.config();

const app = express();;

app.use(cors({ origin: '*' }))
app.use(express.json())

const PORT = process.env.PORT;

app.post("/api/contact", async (req, res) => {
  const { name, email, projectName, projectDescription } = req.body;

  if (!name || !email || !projectName || !projectDescription) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    await sendCollaborationEmails({ name, email, projectName, projectDescription })
    res.status(200).json({ message: "Emails sent successfully!" })
  } catch (err) {
    res.status(500).json({ message: "Failed to send emails" })
  }
})

app.listen(PORT, (req, res) => {
  console.log(`Server running on port ${PORT}`);
})