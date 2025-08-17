import { StyleSheet, ViewStyle } from 'react-native';

interface Styles {
	centerView: Pick<ViewStyle, 'justifyContent' | 'alignItems'>;
}

export default StyleSheet.create<Styles>({
	centerView: {
		justifyContent: 'center',
		alignItems: 'center',
	},
});
