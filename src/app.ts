import fastify from "fastify";
import fs from "fs";
import path from "path";

const app = fastify({ logger: true });
const filePath = path.join(__dirname, "models", "teams.json");

// Função auxiliar para ler os dados do arquivo JSON
const getTeamsData = (): any[] => {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
};

// Rota 1: Listar todas as equipes da F1
app.get("/teams", async (request, reply) => {
  const teams = getTeamsData();
  return teams;
});

// Rota 2: Buscar uma equipe específica pelo ID
app.get("/teams/:id", async (request, reply) => {
  const { id } = request.params as { id: string };
  const teams = getTeamsData();
  
  const team = teams.find((t) => t.id === parseInt(id));

  if (!team) {
    return reply.status(404).send({ message: "Equipe não encontrada" });
  }

  return team;
});

export { app };