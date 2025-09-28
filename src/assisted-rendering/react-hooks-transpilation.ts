import dependenciesMap from "../../dependencies-map.json";

export const reactHooksTranspilation = (code: string): string => {
  const reactHooksMap = new Map([
    ["useState", "React.useState"],
    ["useEffect", "React.useEffect"],
    ["useContext", "React.useContext"],
    ["useReducer", "React.useReducer"],
    ["useCallback", "React.useCallback"],
  ]);

  let transpiledCode = code;

  for (const [hook, replacement] of reactHooksMap) {
    transpiledCode = transpiledCode.replace(new RegExp(hook, "g"), replacement);
  }

  transpiledCode =
    `\nimport React from "${dependenciesMap.imports.react}";\n` +
    `\nimport ReactDOM from "${dependenciesMap.imports["react-dom/client"]}";\n` +
    transpiledCode;

  transpiledCode = transpiledCode.concat(
    "export function mount(element) {\n" +
      "  const root = ReactDOM.createRoot(element);\n" +
      "  root.render(React.createElement(DynamicPokemonList));\n" +
      "}\n"
  );

  return transpiledCode;
};
