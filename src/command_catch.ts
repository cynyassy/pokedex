import type { State } from "./state.js";

export async function commandCatch(state:State, ...args: string[]): Promise<void>{
    const name = args[0];

    if (!name){
        throw new Error("You must enter a Pokemon name!");
    }

    console.log(`Throwing a Pokeball at ${name}...`);

    const pokemon = await state.pokeAPI.fetchPokemon(name);

    const difficulty = Math.max(1, pokemon.base_experience);
    const catchChance = 1/(difficulty/50);
    const roll = Math.random();

    if (roll < catchChance) {
        state.pokedex[pokemon.name] = pokemon;
        console.log(`${pokemon.name} was caught!`);
    } else {
        console.log(`${pokemon.name} escaped!`);
    }




}