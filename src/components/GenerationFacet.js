import { useEffect, useState } from 'react';
import { buildFacet } from '@coveo/headless';
import engine from '../Engine';

const controller = buildFacet(engine, {
  options: {
    field: 'pokemongeneration',
    facetId: 'pokemon-generation',
    numberOfValues: 10,
  },
});

export default function GenerationFacet() {
  const [state, setState] = useState(controller.state);

  useEffect(() => {
    const unsubscribe = controller.subscribe(() => setState(controller.state));
    return unsubscribe;
  }, []);

  return (
    <div style={{ marginBottom: '20px' }}>
      <h3>Generation</h3>
      {state.values.map((value) => (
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
