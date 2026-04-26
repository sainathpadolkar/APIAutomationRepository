export const countriesQueries = {

  getAllCountries: `
    query {
      countries {
        code
        name
        emoji
      }
    }
  `,

  getCountryByCode: `
    query GetCountry($code: ID!) {
      country(code: $code) {
        code
        name
        capital
        currency
      }
    }
  `,

  getCountriesByContinent: `
    query GetCountriesByContinent($code: String!) {
      countries(filter: { continent: { eq: $code } }) {
        name
        code
      }
    }
  `

};