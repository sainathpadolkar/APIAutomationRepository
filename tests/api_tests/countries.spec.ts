import { test, expect } from '@playwright/test';
import { GraphQLService } from '../../src/api/services/GraphQLService';
import { countriesQueries } from '../../src/api/graphql/countriesQueries';

test('Validate all countries list', async ({ request }) => {

  const gql = new GraphQLService(request);

  const response = await gql.executeQuery(
    countriesQueries.getAllCountries
  );

  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  console.log('Countries:', body);

  expect(body.data.countries.length).toBeGreaterThan(0);
});