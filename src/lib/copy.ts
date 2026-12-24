/**
 * Copy text to the clipboard. If the Clipboard API is unavailable or refused,
 * select the given element's contents instead so the user can copy by hand.
 * Resolves to true when the text reached the clipboard.
 */
export async function copyText(text: string, fallbackEl?: Element | null): Promise<boolean> {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		if (fallbackEl) {
			const range = document.createRange();
			range.selectNodeContents(fallbackEl);
			const selection = window.getSelection();
			selection?.removeAllRanges();
			selection?.addRange(range);
		}
		return false;
	}
}
