import { Country, State, City } from "country-state-city";

const ALL_COUNTRIES = Country.getAllCountries();

export const COUNTRIES = ALL_COUNTRIES
  .map((c) => c.name)
  .sort();

function findCountry(name) {
  return ALL_COUNTRIES.find((c) => c.name === name);
}

export function getStatesOf(countryName) {
  const country = findCountry(countryName);
  if (!country) return [];

  return State.getStatesOfCountry(country.isoCode)
    .map((s) => s.name)
    .sort();
}

export function getCitiesOf(countryName, stateName) {
  const country = findCountry(countryName);
  if (!country) return [];

  const state = State.getStatesOfCountry(country.isoCode).find(
    (s) => s.name === stateName
  );
  if (!state) return [];

  return City.getCitiesOfState(country.isoCode, state.isoCode)
    .map((c) => c.name)
    .sort();
}
