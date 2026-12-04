export function initReadingMode(): void {
	const body = document.getElementById('article-body');
	const progress = document.getElementById('reading-progress');
	const enterFocus = document.getElementById('focus-enter');

	const updateProgress = () => {
		if (!body || !progress) {
			return;
		}

		const { top, height } = body.getBoundingClientRect();
		const scrollableHeight = height - innerHeight;
		const read = scrollableHeight > 0 ? Math.min(1, Math.max(0, -top / scrollableHeight)) : 0;
		progress.style.transform = `scaleX(${read})`;
	};

	const setFocus = (isOn: boolean) => {
		document.body.classList.toggle('focus', isOn);
		enterFocus?.setAttribute('aria-pressed', String(isOn));
	};

	addEventListener('scroll', updateProgress, { passive: true });
	updateProgress();

	enterFocus?.addEventListener('click', () => setFocus(true));
	document.getElementById('focus-exit')?.addEventListener('click', () => setFocus(false));
	addEventListener('keydown', (event) => {
		if (event.key === 'Escape') {
			setFocus(false);
		}
	});
}
