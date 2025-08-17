import generateColorShades from '../utils/generateColorShades';

const theme = {
	primary: '#1f2a86',
	secondary: '#175461',
	accent: '#5e5e5e',
	grays: '#96999F',
	error: '#ff0a0a',
	success: '#11ab38',
	warning: '#ed9940',
};

const themes = {
	light: {
		primary: generateColorShades(theme.primary),
		secondary: generateColorShades(theme.secondary),
		accent: generateColorShades(theme.accent),
		grays: generateColorShades(theme.grays),
		error: generateColorShades(theme.error),
		success: generateColorShades(theme.success),
		warning: generateColorShades(theme.warning),
		white: '#FFFFFF',
		black: '#121212',
	},
	dark: {
		primary: generateColorShades(theme.primary, true),
		secondary: generateColorShades(theme.secondary, true),
		accent: generateColorShades(theme.accent, true),
		grays: generateColorShades(theme.grays, true),
		error: generateColorShades(theme.error, true),
		success: generateColorShades(theme.success, true),
		warning: generateColorShades(theme.warning, true),
		white: '#121212',
		black: '#FFFFFF',
	},
};

export default themes;
