// Runs in the page head, before Starlight picks a theme.
// New visitors get the dark theme. Starlight stores an empty value for "Auto" on
// every visit, so visitors from before this change are moved to dark once too.
// After that, whatever they pick in the theme menu is kept.
(() => {
	try {
		if (localStorage.getItem('vector-dark-default')) return;
		if (!localStorage.getItem('starlight-theme')) localStorage.setItem('starlight-theme', 'dark');
		localStorage.setItem('vector-dark-default', '1');
	} catch {
		// Storage is blocked: Starlight falls back to the system setting.
	}
})();
