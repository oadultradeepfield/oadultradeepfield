const GISCUS_ORIGIN = 'https://giscus.app';
const SKY_SCROLL_THRESHOLD = 0.6;

export function initHeader(): void {
	const root = document.documentElement;
	const header = document.getElementById('site-header');
	const sky = document.querySelector<HTMLElement>('[data-sky]');

	document.getElementById('themeToggle')?.addEventListener('click', () => {
		const isDark = root.classList.toggle('dark');
		localStorage.setItem('theme', isDark ? 'dark' : 'light');
		syncGiscusTheme(isDark);
	});

	const syncSurface = () => {
		const isOverContent = sky === null || window.scrollY > sky.offsetHeight * SKY_SCROLL_THRESHOLD;
		header?.classList.toggle('solid', isOverContent);
	};

	addEventListener('scroll', syncSurface, { passive: true });
	syncSurface();
}

function syncGiscusTheme(isDark: boolean): void {
	const frame = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
	const theme = isDark ? 'dark_dimmed' : 'light';
	frame?.contentWindow?.postMessage({ giscus: { setConfig: { theme } } }, GISCUS_ORIGIN);
}
