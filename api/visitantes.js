const APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbxoNXSpYOHVdGT2hQrD4mJ4JX9LKv7uNILzz6auA28tRwcavIZHd4N_mvV6ZRaXZ8WG1w/exec';

export default async function handler(req, res) {
  const qs = new URLSearchParams(req.query).toString();
  const url = APPS_SCRIPT + (qs ? '?' + qs : '');
  try {
    const response = await fetch(url, { redirect: 'follow' });
    const text = await response.text();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');
    res.status(200).send(text);
  } catch (err) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(500).json({ ok: false, error: err.message });
  }
}
