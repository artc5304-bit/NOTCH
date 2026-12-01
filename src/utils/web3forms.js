const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY = '9a17d21d-b2cb-43ad-b6df-9056889045d5';

export async function submitWeb3Form({ form, subject, recipient, extraFields = {} }) {
  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    from_name: 'NOTCH Website',
    subject,
    routed_to: recipient,
    ...extraFields,
  };

  if (form) {
    const formData = new FormData(form);
    for (const [key, value] of formData.entries()) {
      if (typeof value === 'string' && value.trim()) {
        payload[key] = value.trim();
      }
    }
  }

  if (payload.email && !payload.replyto) {
    payload.replyto = payload.email;
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Failed to submit form. Please try again.');
  }
  return data;
}
