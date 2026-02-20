import { useEffect, useState } from 'react';
import { buildSearchBox } from '@coveo/headless';
import engine from '../Engine';

const controller = buildSearchBox(engine);

export default function SearchBox() {
  const [state, setState] = useState(controller.state);

  useEffect(() => {
    const unsubscribe = controller.subscribe(() => setState(controller.state));
    return unsubscribe;
  }, []);

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={state.value}
        onChange={(e) => controller.updateText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && controller.submit()}
        placeholder="Search Pokémon..."
        style={{ padding: '10px', width: '400px', fontSize: '16px' }}
      />
      <button onClick={() => controller.submit()} style={{ padding: '10px 20px', marginLeft: '8px' }}>
        Search
      </button>
    </div>
  );
}
