import axios from 'axios';
import FormData from 'form-data';

const CLEARBACKDROP_ENDPOINT = 'https://clearbackdrop.com/api/v1/remove-background';

export async function removeBackgroundWithClearBackdrop(imageBuffer, mimeType = 'image/png') {
  const form = new FormData();
  const ext = mimeType.split('/')[1] || 'png';
  form.append('image', imageBuffer, {
    filename: `upload.${ext}`,
    contentType: mimeType,
  });

  const headers = {
    ...form.getHeaders(),
  };

  if (process.env.CLEARBACKDROP_API_KEY) {
    headers.Authorization = `Bearer ${process.env.CLEARBACKDROP_API_KEY}`;
  }

  try {
    const response = await axios.post(CLEARBACKDROP_ENDPOINT, form, {
      headers,
      responseType: 'arraybuffer',
      timeout: 45000,
    });

    const contentType = response.headers['content-type'] || '';
    if (contentType.includes('image/')) {
      return Buffer.from(response.data);
    }

    const json = JSON.parse(Buffer.from(response.data).toString('utf8'));
    if (json?.result_url) {
      const imgRes = await axios.get(json.result_url, {
        responseType: 'arraybuffer',
        timeout: 30000,
      });
      return Buffer.from(imgRes.data);
    }

    if (json?.image_base64) {
      const clean = json.image_base64.replace(/^data:image\/\w+;base64,/, '');
      return Buffer.from(clean, 'base64');
    }

    throw new Error('Unexpected response format from ClearBackdrop API.');
  } catch (err) {
    let detail = err.message;
    if (err.response?.data) {
      try {
        const parsed = JSON.parse(Buffer.from(err.response.data).toString('utf8'));
        detail = parsed.message || parsed.error || detail;
      } catch {
        // Not JSON
      }
    }
    const error = new Error(`Background removal failed: ${detail}`);
    error.statusCode = err.response?.status || 502;
    throw error;
  }
}
