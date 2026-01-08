//雨画像とプロパティの作成
let rain = new Object();
rain.img = new Image();
rain.img.src = 'images/rain.png';
rain.x = 100;
rain.y = -100;
// rain.flgCount = 0;
//雨複製の入れ物
let rain_array = [];

/**
* 雨のアニメーション
*
*/
function rain_animation() {
		// console.log("rain_animation");

	//雨のX座標(ランダム)
	rain.x = Math.floor(Math.random() * 1630);

	//雨複製
	rain_array.push(Object.assign( {}, rain));

	// rain_array.forEach(element => {
	rain_array.forEach((element, i) => {
		element.y += 10;
		if ((element.x >= 0 && element.x <= 1472) &&
		(element.y >= -100 && element.y <= 800)) {
			ctx.drawImage(element.img, element.x, element.y);
		} else {
			// //雨フラグ1(非表示)
			// element.flgCount = 1;
			//対象の雨が表示枠から外れたら削除
			rain_array.splice(i, 1);
		}
	});

	// 雨フラグ1(非表示)の場合、配列から削除
	// rain_array.forEach((element, i) => {
	// 	if (element.flgCount === 1) {
	// 		// console.log(`配列削除 i=${i} `);
	// 		rain_array.splice(i, 1);
	// 	}
	// });
}