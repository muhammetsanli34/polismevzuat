import CodePush, { CodePushOptions } from 'react-native-code-push';
import R from '../resources';

export const codePushConfig: CodePushOptions = {
	updateDialog: {
		title: R.string('guncelleme_mevcut'),
		mandatoryUpdateMessage: R.string('guncelleme_indirmek_istermisin'),
		mandatoryContinueButtonLabel: R.string('indir'),
	},
	installMode: CodePush.InstallMode.IMMEDIATE,
	checkFrequency: CodePush.CheckFrequency.ON_APP_RESUME,
};
