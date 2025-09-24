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

  return transpiledCode;
};
