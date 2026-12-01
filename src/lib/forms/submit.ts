/**
 * POST a form payload to one of the site's email endpoints.
 * Resolves on `{ success: true }`; otherwise throws an Error whose message is
 * safe to show to the visitor (same wording the old per-page handlers used).
 */
export async function submitForm(endpoint: string, payload: Record<string, unknown>) {
	try {
		const response = await fetch(endpoint, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload),
			credentials: 'same-origin'
		});
		if (!response.ok) {
			const text = await response.text().catch(() => '');
			let message = `Server error: ${response.status} ${response.statusText}`;
			try {
				const json = JSON.parse(text);
				if (json?.error) message = json.error;
			} catch {
				/* keep the status message */
			}
			throw new Error(message);
		}
		const result = await response.json();
		if (!result.success) throw new Error(result.error || 'Failed to send email');
	} catch (err) {
		console.error('Error sending email:', err);
		if (err instanceof Error && err.name === 'TypeError' && err.message.includes('fetch')) {
			throw new Error(
				'Network error: Failed to connect to our server. This might be due to a network issue.'
			);
		}
		throw err instanceof Error ? err : new Error('Failed to send email. Please try again.');
	}
}
