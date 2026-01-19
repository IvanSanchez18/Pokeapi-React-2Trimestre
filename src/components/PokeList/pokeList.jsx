import { useState, useEffect } from 'react';
import PokeCard from '../PokeCard/pokeCard.jsx';

function PokeList() {
    const [pokemonList, setPokemonList] = useState([]);

    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon?limit=150")
            .then(res => res.json())
            .then(data => {
                Promise.all(
                    data.results.map(pokemon =>
                        fetch(pokemon.url).then(res => res.json())
                    )
                ).then(fullData => setPokemonList(fullData));
            });
    }, []);

    return (
        <main>
            {pokemonList.map((pokemon) => (
                <PokeCard
                    key={pokemon.id}
                    id={pokemon.id}
                    name={pokemon.name}
                    image={pokemon.sprites.front_default}
                    type={pokemon.types[0]?.type.name}
                    type2={pokemon.types[1]?.type.name || ''}
                />
            ))}
        </main>
    );
}

export default PokeList;
