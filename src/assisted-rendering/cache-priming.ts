import path from "path";
import fs from "fs/promises";
import { globalBundling, standaloneBundling } from "./transpilation";

export const standaloneComponentCache = new Map<string, string>();
export const globalReactComponentCache = new Map<string, string>();
const componentsDir = path.join(process.cwd(), "src", "assisted-components");

export const primeCacheWithTranspiledComponents = async () => {
  console.log("🚀 Iniciando aquecimento do cache de componentes...");
  try {
    const allFiles = await fs.readdir(componentsDir, { recursive: true });
    const entryPoints = allFiles
      .filter(
        (file) =>
          path.extname(file.toString()) === ".jsx" &&
          !file.toString().includes("ui/")
      )
      .map((file) => path.join(componentsDir, file.toString()));

    for (const entryPoint of entryPoints) {
      try {
        standaloneComponentCache.set(
          path.basename(entryPoint, ".jsx"),
          await standaloneBundling(entryPoint)
        );
        console.log(
          `- Componente "${path.basename(
            entryPoint
          )}" empacotado para standalone.`
        );

        globalReactComponentCache.set(
          path.basename(entryPoint, ".jsx"),
          await globalBundling(entryPoint)
        );
        console.log(
          `- Componente "${path.basename(
            entryPoint
          )}" empacotado para global React.`
        );
      } catch (error) {
        console.error(
          `❌ Erro ao transpilar o componente "${entryPoint}":`,
          error
        );
      }
    }
    console.log("✅ Cache de componentes aquecido com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao aquecer o cache de componentes:", error);
    process.exit(1);
  }
};
