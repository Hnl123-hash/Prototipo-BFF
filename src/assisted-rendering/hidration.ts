import {
  globalReactComponentCache,
  standaloneComponentCache,
} from "./cache-priming";

export const hydrationAndFetching = async (
  fetchFn: () => Promise<any>,
  componentName: string,
  standaloneBundling: boolean
) => {
  const transpiledTemplate = standaloneBundling
    ? standaloneComponentCache.get(componentName)
    : globalReactComponentCache.get(componentName);
  const fetchData = await fetchFn();

  if (!transpiledTemplate) {
    throw new Error(`Componente "${componentName}" não encontrado no cache.`);
  }

  const finalCode = transpiledTemplate.replace(
    '"__DATA_PLACEHOLDER__"',
    JSON.stringify(fetchData)
  );

  return finalCode;
};
