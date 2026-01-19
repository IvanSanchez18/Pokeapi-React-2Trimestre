import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import "./PokeDetail.css"

function PokemonDetail() {
    const { id } = useParams();
    const [pokemon, setPokemon] = useState(null);

    useEffect(() => {
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
            .then(res => res.json())
            .then(data => setPokemon(data));
    }, [id]);

    return (
        <section className="PokeDetail">
            <h1 className="PokeDetail-Name">{pokemon.name}</h1>

            <div className="PokeDetail-Image">
                <img src={pokemon.sprites.front_default} alt={pokemon.name} />
            </div>

            <div className="PokeDetail-Types">
                {pokemon.types.map(t => (
                    <p key={t.type.name} className={`type-${t.type.name}`}>
                        {t.type.name}
                    </p>
                ))}
            </div>

            <div className="PokeDetail-Stats">
                <p><strong>Altura:</strong> {pokemon.height}</p>
                <p><strong>Peso:</strong> {pokemon.weight}</p>
                <p><strong>Base XP:</strong> {pokemon.base_experience}</p>
            </div>

            <Link to="/" className="PokeDetail-Back">Volver</Link>
        </section>
    );
}

export default PokemonDetail;
