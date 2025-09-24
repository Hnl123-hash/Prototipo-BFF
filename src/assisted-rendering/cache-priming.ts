import path from "path";
import fs from "fs/promises";
import { transpileJSXToJS } from "./transpilation";

export const transpiledComponentCache = new Map<string, string>();
const componentsDir = path.join(process.cwd(), "src", "assisted-components");

export const primeCacheWithTranspiledComponents = async () => {
  console.log("🚀 Iniciando aquecimento do cache de componentes...");
  try {
    const componentFiles = await fs.readdir(componentsDir);

    for (const file of componentFiles) {
      if (path.extname(file) === ".jsx") {
        try {
          const componentName = path.basename(file, ".jsx");
          transpiledComponentCache.set(
            componentName,
            await transpileJSXToJS(file, path.join(componentsDir, file))
          );
        } catch (error) {
          console.error(`❌ Erro ao transpilar o componente "${file}":`, error);
        }
      }
    }
    console.log("✅ Cache de componentes aquecido com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao aquecer o cache de componentes:", error);
    process.exit(1);
  }
};
