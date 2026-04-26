import { APIRequestContext } from '@playwright/test';
import { ApiClient } from '../core/ApiClient';

export class GraphQLService extends ApiClient {

  constructor(request: APIRequestContext) {
    super(request, 'https://countries.trevorblades.com/');
  }

  async executeQuery(query: string, variables?: any) {

    console.log('Query:', query);
    console.log('Variables:', variables);

    const response = await this.post('', {
      query,
      variables
    }, {
      'Content-Type': 'application/json'
    });

    console.log('Status:', response.status());

    return response;
  }
}