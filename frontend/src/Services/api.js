const BASE_URL = "http://localhost:5000";

// LOGIN API
export async function loginUser(data) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return response.json();
}

// UPLOAD PDF API
export async function uploadPDF() {
  const response = await fetch(`${BASE_URL}/upload-pdf`, {
    method: "POST"
  });

  return response.json();
}
