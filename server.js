import 'dotenv/config';
import app from './src/app.js';
import { initDb } from './src/config/database.js';

const PORT = process.env.PORT || 3000;

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
});
