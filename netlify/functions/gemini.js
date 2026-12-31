exports.handler = async (event) => {
  const headers = { "content-type": "application/json" };
  const fail = (statusCode, message) => ({
    statusCode,
    headers,
    body: JSON.stringify({ error: { code: statusCode, message } }),
  });

  if (event.httpMethod !== "POST") return fail(405, "Use POST");

  const key = process.env.GEMINI_API_KEY;
  if (!key) return fail(500, "GEMINI_API_KEY is not set in Netlify");

  const body = event.isBase64Encoded
    ? Buffer.from(event.body, "base64").toString("utf8")
    : event.body;

  try {
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: { ...headers, "x-goog-api-key": key },
        body,
      }
    );
    return { statusCode: res.status, headers, body: await res.text() };
  } catch (e) {
    return fail(502, "Could not reach Gemini");
  }
};