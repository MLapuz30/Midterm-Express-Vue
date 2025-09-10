import express from 'express';
import cors from 'cors';

const corsOptions = {
  origin: 'http://localhost:5173', 
  optionsSuccessStatus: 200
};

const app = express();
app.use(cors(corsOptions));

const port = 3000;

app.get('/api/items', (req, res) => {
  res.json([
    { id: 1, name: 'Item One' },
    { id: 2, name: 'Item Two' },
    { id: 3, name: 'Item Three' }
  ]);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
