import { mockFarmers } from "./mock_data";

export async function fetchFarmers() {
  // Simulate an API call with a delay
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return mockFarmers;
}
