declare module 'i18n-js' {
	var fallbacks: boolean;
	var translations: {
		[keys: string]: any;
	};
	var defaultLocale: string;
	var locale: string;
	function currentLocale(): string;
	function t(key: 'polismevzuat'): 'Polis Mevzuat';
	function t(key: 'guncelleme_mevcut'): 'G\u00FCncelleme mevcut';
	function t(key: 'guncelleme_indirmek_istermisin'): 'G\u00FCncellemeyi indirmek ister misiniz?';
	function t(key: 'indir'): '\u0130ndir';
}

declare module '*.json' {
	const value: any;
	export default value;
}
