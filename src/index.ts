import express, { Request, Response } from 'express';
import fs from 'fs/promises'; // Usando a versão de promessas do 'fs'
import path from 'path';
import * as babel from '@babel/core';
import cors from 'cors'; // Importe o cors



// --- Tipagem para os dados do produto ---
interface Product {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
}

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors()); 

// --- Simulação de um fetch para um microserviço interno ---
const fetchProductData = async (productId: string): Promise<Product> => {
  return {
    id: productId,
    name: `Produto Transpilado ${productId}`,
    price: 'R$ 359,90',
    imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${productId}.png`, // Imagem de exemplo
  };
};

// --- Cache em memória para evitar transpilar o mesmo arquivo toda vez (IMPORTANTE para performance) ---
const transpiledCache = new Map<string, string>();

// --- Endpoint principal ---
app.get('/api/componente-assistido/ProductCard', async (req: Request, res: Response) => {
  const { productId } = req.query;

  // Validação mais robusta do parâmetro
  if (!productId || typeof productId !== 'string') {
    return res.status(400).send('// Erro: O parâmetro "productId" é obrigatório e deve ser uma string.');
  }

  try {
    const componentPath = path.join(process.cwd(), 'src', 'assisted-components', 'DynamicProductCard.jsx');
    let transpiledCode = transpiledCache.get(componentPath);

    if (!transpiledCode) {
      console.log(`[Cache Miss] Transpilando ${componentPath} pela primeira vez...`);
      // 1. Lê o arquivo .jsx como texto
      const jsxCode = await fs.readFile(componentPath, 'utf-8');

      // 2. Transpila o JSX para JavaScript puro usando Babel
      const result = await babel.transformAsync(jsxCode, {
        presets: ["@babel/preset-react"],
      });

      if (result?.code) {
        transpiledCode = result.code;
        transpiledCache.set(componentPath, transpiledCode); // Salva no cache
      } else {
        throw new Error('Falha ao transpilar o componente com Babel.');
      }
    } else {
        console.log(`[Cache Hit] Usando versão em cache para ${componentPath}.`);
    }

    // 3. Faz o fetch dos dados vivos
    const productData = await fetchProductData(productId);

    // 4. Injeta os dados vivos no código transpilado, substituindo o placeholder
    const finalCode = transpiledCode.replace(
      '"__DATA_PLACEHOLDER__"', // aspas são importantes pois o placeholder está numa string no código
      JSON.stringify(productData)
    );

    // 5. Retorna o código final como um script JS
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.send(finalCode);

  } catch (error: any) {
    console.error("Falha na transpilação ou geração do componente:", error);
    res.status(500).send(`// Erro no servidor: ${error.message}`);
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor BFF (com Babel) rodando em http://localhost:${PORT}`);
});