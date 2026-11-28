// src/api.js
const BASE_URL = 'https://dummyjson.com';

export async function fetchCustomers() {
  const response = await fetch(`${BASE_URL}/users`);

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }

  const data = await response.json();
  return data.users;
}

// 👇 NEW in Challenge C: Sends search query directly to DummyJSON's server!
export async function searchCustomersOnServer(query) {
  const response = await fetch(
    `${BASE_URL}/users/search?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error(`Search failed: ${response.status}`);
  }

  const data = await response.json();
  return data.users; // Returns matching users from all 208 server records
}
