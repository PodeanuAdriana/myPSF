const API_URL = import.meta.env.VITE_API_URL;

export async function testBackendConnection() {
  console.log("API URL:", API_URL);

  const response = await fetch(`${API_URL}/api/health`);

  console.log("HTTP Status:", response.status);

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  const data = await response.json();

  console.log("API Response:", data);

  return data;
}
export async function submitQuote(formData) {
  const API_URL = import.meta.env.VITE_API_URL;

  const response = await fetch(`${API_URL}/api/quote-requests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(formData)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
      result.title ||
      "Solicitarea nu a putut fi trimisă."
    );
  }

  return result;
}