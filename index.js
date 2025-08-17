import 'react-native-gesture-handler';
import { AppRegistry, LogBox } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';

LogBox.ignoreLogs(['VirtualizedLists should never be nested', 'Encountered two children with the same key,']);

AppRegistry.registerComponent(appName, () => App);
