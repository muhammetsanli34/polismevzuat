module.exports = {
	root: true,
	extends: ['@react-native-community', 'plugin:react-hooks/recommended'],
	parser: '@typescript-eslint/parser',
	rules: {
		'react-hooks/exhaustive-deps': [
			'error',
			{
				additionalHooks: '(useStyle|useFlatStyle)',
			},
		],
		'react-hooks/rules-of-hooks': 'error',
	},
};
