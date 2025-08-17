import React, { FC, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import WebView from 'react-native-webview';
import { RootStackScreen } from '../../router/types/RootStackNavigatorTypes';

interface WebviewScreenProps extends RootStackScreen<'WebView'> {
	uri: string;
}

const WebviewScreen: FC<WebviewScreenProps> = (props) => {
	const uri = useMemo(() => props.route.params.uri, [props.route.params.uri]);

	return (
		<View style={styles.container}>
			<WebView source={{ uri: uri }} cacheMode={'LOAD_NO_CACHE'} />
		</View>
	);
};

export default WebviewScreen;

const styles = StyleSheet.create({
	container: { flex: 1 },
});
