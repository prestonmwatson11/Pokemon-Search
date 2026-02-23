import { useEffect, useState } from 'react';
import { buildFacet } from '@coveo/headless';
import engine from '../Engine';

const controller = buildFacet(engine, {
  options: {
    field: 'pokemontype',
    facetId: 'pokemon-type',
    numberOfValues: 20,
  },
});

const VALID_POKEMON_TYPES = new Set([
  'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice',
  'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic',
  'Bug', 'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy'
]);

export default function TypeFacet() {
  const [state, setState] = useState(controller.state);

  useEffect(() => {
    const unsubscribe = controller.subscribe(() => setState(controller.state));
    return unsubscribe;
  }, []);

  return (
    <div style={{ marginBottom: '20px' }}>
      <h3>Type</h3>
      {state.values
        .filter((value) => VALID_POKEMON_TYPES.has(value.value))
        .map((value) => (
          <label key={value.value} style={{ display: 'block', cursor: 'pointer', padding: '2px 0' }}>
            <input
              type="checkbox"
              checked={controller.isValueSelected(value)}
              onChange={() => controller.toggleSelect(value)}
            />
            {' '}{value.value} ({value.numberOfResults})
          </label>
        ))}
    </div>
  );
}