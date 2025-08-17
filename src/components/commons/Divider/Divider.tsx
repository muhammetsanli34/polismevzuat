import React from 'react';
import { StyleSheet, View } from 'react-native';
import useTheme from '../../../hooks/useTheme';

const Divider = () => {
	const { colors } = useTheme();
	return <View style={[styles.container, { borderBottomColor: colors.grays.t_2 }]} />;
};

export default Divider;

const styles = StyleSheet.create({
	container: { borderBottomWidth: 0.5 },
});
