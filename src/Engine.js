import { buildSearchEngine, getOrganizationEndpoints } from '@coveo/headless';

const engine = buildSearchEngine({
  configuration: {
    organizationId: 'ptoq6ygmb7eczgokmy2xfld2n3a',
    accessToken: 'xx12e59679-0dea-42b7-909c-d92477be9c10',
    organizationEndpoints: getOrganizationEndpoints('ptoq6ygmb7eczgokmy2xfld2n3a'),
    search: {
      searchHub: 'pokemon-search',
    },
  },
});

export default engine;