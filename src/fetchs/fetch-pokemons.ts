import { Pokemon } from "../types/pokemon.types";

export const fetchPokemonListData = async (): Promise<Pokemon[]> => {
  console.log("Buscando dados dos pokémons...");
  const pokemonIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const fetchPromises = pokemonIds.map((id) =>
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Falha ao buscar dados dos pokemons`);
        return res.json();
      })
      .then((data) => ({
        id: data.id,
        name: data.name,
        imageUrl: data.sprites.front_default,
        types: data.types.map((typeInfo: any) => typeInfo.type.name),
        abilities: data.abilities.map(
          (abilityInfo: any) => abilityInfo.ability.name
        ),
      }))
  );

  const pokemonList = await Promise.all(fetchPromises);
  console.log("Fetch completo!");
  return pokemonList;
};
