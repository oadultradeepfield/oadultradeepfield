const SKY_SCROLL_THRESHOLD = 0.6;

export function initHeader(): void {
	const root = document.documentElement;
	const header = document.getElementById('site-header');
	const sky = document.querySelector<HTMLElement>('[data-sky]');

	document.getElementById('themeToggle')?.addEventListener('click', () => {
		const isDark = root.classList.toggle('dark');
		localStorage.setItem('theme', isDark ? 'dark' : 'light');
	});

	const syncSurface = () => {
		const isOverContent = sky === null || window.scrollY > sky.offsetHeight * SKY_SCROLL_THRESHOLD;
		header?.classList.toggle('solid', isOverContent);
	};

	addEventListener('scroll', syncSurface, { passive: true });
	syncSurface();
}
