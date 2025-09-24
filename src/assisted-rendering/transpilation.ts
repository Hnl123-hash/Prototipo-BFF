import path from "path";
import fs from "fs/promises";
import * as babel from "@babel/core";
import { reactHooksTranspilation } from "./react-hooks-transpilation";

export const transpileJSXToJS = async (
  file: string,
  filePath: string
): Promise<string> => {
  const componentName = path.basename(file, ".jsx");

  console.log(`- Transpilando: ${file}`);
  const jsxCode = await fs.readFile(filePath, "utf-8");
  const jsxCodeWithoutHooks = reactHooksTranspilation(jsxCode);

  const result = await babel.transformAsync(jsxCodeWithoutHooks, {
    presets: ["@babel/preset-react"],
  });

  if (!result?.code) {
    throw new Error(`Falha ao transpilar o componente "${componentName}".`);
  }

  return result?.code;
};
