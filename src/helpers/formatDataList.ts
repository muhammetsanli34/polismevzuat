const formatDataList = (dataList, numColumns) => {
	while (dataList.length % numColumns) {
		dataList.push({ empty: true });
	}

	return dataList;
};

export default formatDataList;
