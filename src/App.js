import { useEffect } from 'react';
import { loadSearchActions, loadSearchAnalyticsActions } from '@coveo/headless';
import engine from './Engine';
import SearchBox from './components/SearchBox';
import ResultList from './components/ResultList';
import TypeFacet from './components/TypeFacet';
import GenerationFacet from './components/GenerationFacet';
import './App.css';

function App() {
  useEffect(() => {
    const timeout = setTimeout(() => {
      const searchActions = loadSearchActions(engine);
      const analyticsActions = loadSearchAnalyticsActions(engine);
      engine.dispatch(searchActions.executeSearch(analyticsActions.logInterfaceLoad()));
    }, 100);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Pokédex Search</h1>
        <p className="app-subtitle">Search across 1,027 Pokémon from all generations</p>
      </header>

      <SearchBox />
      <div className="app-layout">
        <aside className="sidebar">
          <TypeFacet />
          <GenerationFacet />
        </aside>
        <section className="results-area">
          <ResultList />
        </section>
      </div>
    </div>
  );
}

export default App;