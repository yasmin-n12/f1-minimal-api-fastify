import { app } from "./app";

const PORT = 3333;

const start = async () => {
  try {
    await app.listen({ port: PORT });
    console.log(`F1 Minimal API rodando com sucesso na porta ${PORT} 🏁`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();