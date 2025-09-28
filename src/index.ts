import express, { Request, Response } from "express";
import cors from "cors"; // Importe o cors
import { primeCacheWithTranspiledComponents } from "./assisted-rendering/cache-priming";
import { fetchPokemonListData } from "./fetchs/fetch-pokemons";
import { hydrationAndFetching } from "./assisted-rendering/hidration";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());

app.get(
  "/api/componente-assistido/:componentName",
  async (req: Request, res: Response) => {
    const { componentName } = req.params;
    const clientFramework = req.headers["x-client-framework"];
    console.log(`Requisição recebida para o componente: ${componentName}`);

    try {
      const finalCode = await hydrationAndFetching(
        fetchPokemonListData,
        "pokemon-list",
        clientFramework === "standalone"
      );

      res.setHeader("Content-Type", "application/javascript; charset=utf-8");

      return res.send(finalCode);
    } catch (error: any) {
      console.error(`Falha ao processar o componente ${componentName}:`, error);
      res.status(500).send(`// Erro no servidor: ${error.message}`);
    }
  }
);

const startServer = async () => {
  await primeCacheWithTranspiledComponents();

  app.listen(PORT, () => {
    console.log(`🚀 Servidor BFF rodando em http://localhost:${PORT}`);
  });
};

startServer();
