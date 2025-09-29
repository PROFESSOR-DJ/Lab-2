import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Simple in-memory storage (replace with MongoDB if needed)
let scores = [];

// Generate multiplication questions
app.get('/api/questions', (req, res) => {
  const { table, count = 10 } = req.query;
  const questions = [];
  
  for (let i = 0; i < count; i++) {
    const num1 = table ? parseInt(table) : Math.floor(Math.random() * 12) + 1;
    const num2 = Math.floor(Math.random() * 12) + 1;
    
    questions.push({
      id: i,
      question: `${num1} × ${num2}`,
      answer: num1 * num2,
      options: generateOptions(num1 * num2)
    });
  }
  
  res.json(questions);
});

// Save score
app.post('/api/scores', (req, res) => {
  const { name, score, time } = req.body;
  scores.push({ name, score, time, date: new Date() });
  scores.sort((a, b) => b.score - a.score); // Sort by score descending
  scores = scores.slice(0, 10); // Keep top 10
  res.json({ success: true });
});

// Get leaderboard
app.get('/api/leaderboard', (req, res) => {
  res.json(scores.slice(0, 10));
});

function generateOptions(correctAnswer) {
  const options = [correctAnswer];
  while (options.length < 4) {
    const randomAnswer = correctAnswer + Math.floor(Math.random() * 10) - 5;
    if (randomAnswer > 0 && !options.includes(randomAnswer)) {
      options.push(randomAnswer);
    }
  }
  return options.sort(() => Math.random() - 0.5);
}

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});