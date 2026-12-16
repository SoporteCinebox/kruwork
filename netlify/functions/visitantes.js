const APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbwY1Vjqj2eKSqroggzQHAzAF_ea_grNIK8-p2PFT_k17eQvDfV1QX6Ff5L4xyNK_JRw9A/exec';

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
