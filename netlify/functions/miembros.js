const APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbx_huxnhtV7GHTOnM8AQvu_ejYdhsSN6jYfLGrjdNkQrvKKepdrtGj-wLnBrfMnXotihA/exec';

exports.handler = async function(event) {
  const params = event.queryStringParameters || {};
  const qs = new URLSearchParams(params).toString();
  const url = APPS_SCRIPT + (qs ? '?' + qs : '');
  try {
    const response = await fetch(url, { redirect: 'follow' });
    const text = await response.text();
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: text
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ ok: false, error: err.message })
    };
  }
};
