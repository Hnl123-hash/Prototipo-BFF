import path from "path";
import fs from "fs/promises";
import { transpileJSXToJS } from "./transpilation";

export const transpiledComponentCache = new Map<string, string>();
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
        transpiledComponentCache.set(
          path.basename(entryPoint, ".jsx"),
          await transpileJSXToJS(entryPoint)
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
