// Creates a Retell web call for the Clinica Dental La Paz AI receptionist demo.
// Same wiring as the All Care Dentistry receptionist demo (Retell v3 API).
// BEFORE THIS WORKS: replace AGENT_ID below with the new Retell agent created
// for Clinica Dental La Paz, and set RETELL_API_KEY in this site's Netlify
// environment variables (same key used by the All Care / Nash demo sites).
const AGENT_ID = "agent_bd72fc1ec106bc904a09806276";

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }
  const apiKey = process.env.RETELL_API_KEY;
  if (!apiKey) {
    return { statusCode: 500, body: JSON.stringify({ error: "Server not configured" }) };
  }
  try {
    const resp = await fetch("https://api.retellai.com/v3/create-web-call", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ agent_id: AGENT_ID })
    });
    const data = await resp.json();
    if (!resp.ok) {
      return { statusCode: 502, body: JSON.stringify({ error: "Retell error", detail: data }) };
    }
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    };
  } catch (e) {
    return { statusCode: 502, body: JSON.stringify({ error: String(e) }) };
  }
};
