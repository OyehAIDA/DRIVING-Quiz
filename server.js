import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/questions", (req, res) => {
  const raw = fs.readFileSync(path.join(__dirname, "data", "questions.json"), "utf-8");
  const questions = JSON.parse(raw);
  const includeAnswers = req.query.includeAnswers === "1";
  if (includeAnswers) return res.json(questions);
  const safe = questions.map(({ answer, explanation, ...rest }) => rest);
  res.json(safe);
});

app.get("/api/questions/:id", (req, res) => {
  const id = Number(req.params.id);
  const raw = fs.readFileSync(path.join(__dirname, "data", "questions.json"), "utf-8");
  const questions = JSON.parse(raw);
  const q = questions.find(x => x.id === id);
  if (!q) return res.status(404).json({ error: "Not found" });
  res.json(q);
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`SGI quiz running on port ${PORT}`));
