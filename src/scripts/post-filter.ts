export function initPostFilter(): void {
	const search = document.querySelector<HTMLInputElement>('#post-search');
	const tagFilter = document.querySelector<HTMLSelectElement>('#post-tag');
	const count = document.querySelector<HTMLElement>('#post-count');
	const empty = document.querySelector<HTMLElement>('#post-empty');

	if (!search || !tagFilter || !count || !empty) {
		return;
	}

	const rows = [...document.querySelectorAll<HTMLElement>('[data-post]')];
	const yearGroups = [...document.querySelectorAll<HTMLElement>('[data-year-group]')];

	const applyFilters = () => {
		const term = search.value.trim().toLowerCase();
		const tag = tagFilter.value;
		const isFiltering = term !== '' || tag !== '';

		for (const row of rows) {
			const rowTags = row.dataset.tags?.split('|') ?? [];
			const matchesTag = tag === '' || rowTags.includes(tag);
			const matchesTitle = (row.dataset.title ?? '').includes(term);
			row.hidden = !(matchesTag && matchesTitle && (isFiltering || row.dataset.featured === undefined));
		}

		for (const group of yearGroups) {
			group.hidden = group.querySelector('[data-post]:not([hidden])') === null;
		}

		const shownCount = rows.filter((row) => !row.hidden).length;
		count.textContent = isFiltering ? `${shownCount} of ${rows.length} posts` : `${rows.length} posts`;
		empty.hidden = !isFiltering || shownCount > 0;

		const url = new URL(location.href);
		if (tag === '') url.searchParams.delete('tag');
		else url.searchParams.set('tag', tag);
		history.replaceState(null, '', url);
	};

	const requestedTag = new URLSearchParams(location.search).get('tag');
	if (requestedTag !== null && [...tagFilter.options].some((option) => option.value === requestedTag)) {
		tagFilter.value = requestedTag;
	}

	search.addEventListener('input', applyFilters);
	tagFilter.addEventListener('change', applyFilters);
	applyFilters();
}
