import { ColorShade, IColorShades, ThemeColorGenerator } from '../store/theme/ThemeTypes';

const generateColorShades: ThemeColorGenerator = (color, darkMode = false, percent = 0.15) => {
	const shades: string[] = [];

	const factor = percent;
	const shadeCount = Math.floor(1 / factor) * 2 + 1;

	const centerPoint = Math.floor(shadeCount / 2);

	color = color.trim().replace(/#/g, '');
	if (color.length === 6) {
		const curR = parseInt(color.slice(0, 2), 16);
		const curG = parseInt(color.slice(2, 4), 16);
		const curB = parseInt(color.slice(4, 6), 16);
		//
		for (let i = 0; i < shadeCount; i++) {
			let R = curR;
			let G = curG;
			let B = curB;
			if (i < centerPoint) {
				//rengi aciyor
				//
				const idx = centerPoint - i;
				//
				R = R + (255 - R) * idx * factor;
				G = G + (255 - G) * idx * factor;
				B = B + (255 - B) * idx * factor;

				//
			} else if (i > centerPoint) {
				//rengi karartiyor
				//
				const idx = centerPoint + 1 - (shadeCount - i);

				R = R * (1 - factor * idx);
				G = G * (1 - factor * idx);
				B = B * (1 - factor * idx);
				//
			}
			//
			shades[i] = getClrStr({ R, G, B });
		}
	}

	darkMode ? shades.reverse() : shades;

	const shadesValues: IColorShades = {
		t_1: '#000',
		t_2: '#000',
		t_3: '#000',
		t_4: '#000',
		t_7: '#000',
		t_6: '#000',
		t_5: '#000',
		t_8: '#000',
		t_9: '#000',
		t_10: '#000',
		t_11: '#000',
		t_12: '#000',
		t_13: '#000',
	};

	// Skip white and black

	for (let i = 0; i < shades.length; i++) {
		const element = shades[i];
		const key: ColorShade = `t_${i + 1}` as ColorShade;
		shadesValues[key] = element;
	}

	return shadesValues;
};

export const getClrStr = ({ R, G, B }: { R: number; G: number; B: number }): string => {
	let Rstr = Math.floor(R).toString(16);
	if (Rstr.length !== 2) Rstr = '0' + Rstr;
	let Gstr = Math.floor(G).toString(16);
	if (Gstr.length !== 2) Gstr = '0' + Gstr;
	let Bstr = Math.floor(B).toString(16);
	if (Bstr.length !== 2) Bstr = '0' + Bstr;
	return `#${Rstr}${Gstr}${Bstr}`;
};
export default generateColorShades;
