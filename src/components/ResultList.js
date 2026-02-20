import { useEffect, useState } from 'react';
import { buildResultList, loadFieldActions } from '@coveo/headless';
import engine from '../Engine';

const fieldActions = loadFieldActions(engine);
engine.dispatch(
  fieldActions.registerFieldsToInclude([
    'pokemontype',
    'pokemongeneration',
    'pokemonimage',
    'pokemonnumber',
  ])
);

const controller = buildResultList(engine);

// Known valid Pokemon types for filtering out junk values
const VALID_TYPES = new Set([
  'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice',
  'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic',
  'Bug', 'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy'
]);

function cleanPokemonName(title) {
  return title.replace(/ Pokédex:.*$/, '').replace(/ \|.*$/, '');
}

function getCleanTypes(rawTypes) {
  if (!rawTypes) return [];
  const types = Array.isArray(rawTypes) ? rawTypes : [rawTypes];
  const seen = new Set();
  return types.filter(t => {
    if (!VALID_TYPES.has(t) || seen.has(t)) return false;
    seen.add(t);
    return true;
  });
}

function getNumber(rawNumber) {
  if (!rawNumber) return '';
  const num = Array.isArray(rawNumber) ? rawNumber[0] : rawNumber;
  return `#${num}`;
}

function getImage(rawImage) {
  if (!rawImage) return null;
  return Array.isArray(rawImage) ? rawImage[0] : rawImage;
}

export default function ResultList() {
  const [state, setState] = useState(controller.state);

  useEffect(() => {
    const unsubscribe = controller.subscribe(() => setState(controller.state));
    return unsubscribe;
  }, []);

  if (state.firstSearchExecuted && state.results.length === 0) {
    return (
      <div className="no-results">
        <div className="no-results-emoji">🔍</div>
        <p className="no-results-text">No Pokémon found</p>
        <p style={{ color: '#999', marginTop: '4px' }}>Try a different search term</p>
      </div>
    );
  }

  return (
    <div className="results-grid">
      {state.results.map((result) => {
        const name = cleanPokemonName(result.title);
        const types = getCleanTypes(result.raw.pokemontype);
        const number = getNumber(result.raw.pokemonnumber);
        const image = getImage(result.raw.pokemonimage);
        const generation = result.raw.pokemongeneration
          ? (Array.isArray(result.raw.pokemongeneration) ? result.raw.pokemongeneration[0] : result.raw.pokemongeneration)
          : '';

        return (
          <div key={result.uniqueId} className="result-card">
            <div className="result-image-wrapper">
              {image ? (
                <img src={image} alt={name} className="result-image" />
              ) : (
                <span style={{ fontSize: '2rem' }}>❓</span>
              )}
            </div>
            <div className="result-info">
              {number && <span className="result-number">{number}</span>}
              <h3 className="result-name">{name}</h3>
              {types.length > 0 && (
                <div className="result-types">
                  {types.map((type) => (
                    <span key={type} className={`type-badge type-${type}`}>
                      {type}
                    </span>
                  ))}
                </div>
              )}
              {generation && <p className="result-generation">{generation}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}