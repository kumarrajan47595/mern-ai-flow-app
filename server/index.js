const express = require("express");
const cors = require("cors");
const axios = require("axios");
const mongoose = require("mongoose");

require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/ask-ai", async (req, res) => {
  try {
    const { prompt } = req.body;
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );
    const answer = response.data.choices[0].message.content;

    res.json({ answer });
  } catch (error) {
    console.log(error.response?.data);
    res.status(500).json({ error: "Something went wrong" });
  }
});

mongoose.connect(`${process.env.db}`);

const ChatSchema = new mongoose.Schema({
  prompt: String,
  response: String,
});

const Chat = mongoose.model("Chat", ChatSchema);

app.post("/api/save", async (req, res) => {
  try {
    const { prompt, response } = req.body;

    await Chat.create({ prompt, response });

    res.json({ message: "Saved successfully" });
  } catch (err) {
    res.status(500).json({ error: "Save failed" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
