import path from "path";
import esbuild, { Plugin } from "esbuild";
import dependenciesMap from "../../dependencies-map.json";
import { reactHooksTranspilation } from "./react-hooks-transpilation";

const selectiveBundlingPlugin = (manifest: any): Plugin => ({
  name: "selective-bundling-resolver",
  setup(build) {
    const externalPackages = Object.keys(manifest.imports);
    build.onResolve({ filter: /.*/ }, (args) => {
      if (externalPackages.includes(args.path)) {
        return {
          path: manifest.imports[args.path as keyof typeof manifest.imports],
          external: true,
        };
      }
    });
  },
});

export const globalBundling = async (filePath: string): Promise<string> => {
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
    external: ["react", "react/jsx-runtime"],
  });

  let code = new TextDecoder().decode(result.outputFiles[0].contents);
  code = code.replace(
    /import\s+.*\s+from\s+['"]react(\/jsx-runtime)?['"];/g,
    ""
  );

  return reactHooksTranspilation(code);
};

export const standaloneBundling = async (filePath: string): Promise<string> => {
  const componentName = path.basename(filePath, ".jsx");
  console.log(`- Bundling: ${componentName}.jsx`);

  const result = await esbuild.build({
    entryPoints: [filePath],
    bundle: true,
    write: false,
    format: "esm",
    platform: "browser",
    jsx: "transform",
    external: ["react", "react/jsx-runtime"],
    plugins: [selectiveBundlingPlugin(dependenciesMap)],
  });

  const code = new TextDecoder().decode(result.outputFiles[0].contents);
  return code;
};
