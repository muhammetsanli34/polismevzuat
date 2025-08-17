import i18n from 'i18n-js';
import Config from 'react-native-config';
import { findBestAvailableLanguage } from 'react-native-localize';
import en from '../resources/translations/en.json';
import tr from '../resources/translations/tr.json';
import dayjs from 'dayjs';
import 'dayjs/locale/en';
import 'dayjs/locale/tr';

export const Locales = { tr, en };

dayjs.locale(findBestLang());
i18n.defaultLocale = Config.DEFAULT_LOCALE;
i18n.locale = findBestLang();
i18n.fallbacks = true;
i18n.translations = Locales;

export default i18n;

function findBestLang(): string {
	return findBestAvailableLanguage(Object.keys(Locales))?.languageTag ?? Config.DEFAULT_LOCALE;
}
