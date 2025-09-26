import path from "path";
import fs from "fs/promises";
import * as babel from "@babel/core";
import esbuild from "esbuild";
import { reactHooksTranspilation } from "./react-hooks-transpilation";

export const transpileJSXToJS = async (filePath: string): Promise<string> => {
  const componentName = path.basename(filePath, ".jsx");
  console.log(`- Bundling: ${componentName}.jsx`);

  const result = await esbuild.build({
    entryPoints: [filePath],
    bundle: true,
    write: false,
    format: "esm",
    platform: "browser",
    jsx: "transform",
    jsxFactory: "React.createElement",
    jsxFragment: "React.Fragment",
    //minify: true,
  });

  const code = new TextDecoder().decode(result.outputFiles[0].contents);
  return code;
};
