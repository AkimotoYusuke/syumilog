//桜画像とプロパティの作成
let cherryblossom = new Object();
cherryblossom.img = new Image();
cherryblossom.img.src = 'images/cherryblossom.png';
cherryblossom.size = 10;
cherryblossom.x1 = 350;
cherryblossom.y1 = -300;
cherryblossom.rotate1 = 0;
cherryblossom.before_x1 = cherryblossom.x1;
cherryblossom.before_y1 = cherryblossom.y1;
cherryblossom.before_rotate1 = cherryblossom.rotate1;
cherryblossom.x2 = 300;
cherryblossom.y2 = -500;
cherryblossom.rotate2 = 90;
cherryblossom.before_x2 = cherryblossom.x2;
cherryblossom.before_y2 = cherryblossom.y2;
cherryblossom.before_rotate2 = cherryblossom.rotate2;
cherryblossom.x3 = 200;
cherryblossom.y3 = -300;
cherryblossom.rotate3 = 180;
cherryblossom.before_x3 = cherryblossom.x3;
cherryblossom.before_y3 = cherryblossom.y3;
cherryblossom.before_rotate3 = cherryblossom.rotate3;
cherryblossom.x4 = 100;
cherryblossom.y4 = -500;
cherryblossom.rotate4 = 270;
cherryblossom.before_x4 = cherryblossom.x4;
cherryblossom.before_y4 = cherryblossom.y4;
cherryblossom.before_rotate4 = cherryblossom.rotate4;
cherryblossom.x5 = -16;
cherryblossom.y5 = -16;
cherryblossom.rotate5 = 45;
cherryblossom.before_x5 = cherryblossom.x5;
cherryblossom.before_y5 = cherryblossom.y5;
cherryblossom.before_rotate5 = cherryblossom.rotate5;
cherryblossom.x6 = -100;
cherryblossom.y6 = -600;
cherryblossom.rotate6 = 120;
cherryblossom.before_x6 = cherryblossom.x6;
cherryblossom.before_y6 = cherryblossom.y6;
cherryblossom.before_rotate6 = cherryblossom.rotate6;
cherryblossom.x7 = -150;
cherryblossom.y7 = -500;
cherryblossom.rotate7 = 240;
cherryblossom.before_x7 = cherryblossom.x7;
cherryblossom.before_y7 = cherryblossom.y7;
cherryblossom.before_rotate7 = cherryblossom.rotate7;
cherryblossom.x8 = -200;
cherryblossom.y8 = -700;
cherryblossom.rotate8 = 135;
cherryblossom.before_x8 = cherryblossom.x8;
cherryblossom.before_y8 = cherryblossom.y8;
cherryblossom.before_rotate8 = cherryblossom.rotate8;
cherryblossom.x9 = -250;
cherryblossom.y9 = -800;
cherryblossom.rotate9 = 230;
cherryblossom.before_x9 = cherryblossom.x9;
cherryblossom.before_y9 = cherryblossom.y9;
cherryblossom.before_rotate9 = cherryblossom.rotate9;
cherryblossom.x10 = -300;
cherryblossom.y10 = -300;
cherryblossom.rotate10 = 275;
cherryblossom.before_x10 = cherryblossom.x10;
cherryblossom.before_y10 = cherryblossom.y10;
cherryblossom.before_rotate10 = cherryblossom.rotate10;
cherryblossom.x11 = -400;
cherryblossom.y11 = -100;
cherryblossom.rotate11 = 0;
cherryblossom.before_x11 = cherryblossom.x11;
cherryblossom.before_y11 = cherryblossom.y11;
cherryblossom.before_rotate11 = cherryblossom.rotate11;

/**
* 桜のアニメーション
*
*/
function cherryblossom_animation() {
	let numArray1 = cherryblossom_move(cherryblossom.size, cherryblossom.x1, cherryblossom.y1, cherryblossom.rotate1,
	cherryblossom.before_x1, cherryblossom.before_y1, cherryblossom.before_rotate1);
	cherryblossom.x1 = numArray1[0];
	cherryblossom.y1 = numArray1[1];
	cherryblossom.rotate1 = numArray1[2];

	let numArray2 = cherryblossom_move(cherryblossom.size, cherryblossom.x2, cherryblossom.y2, cherryblossom.rotate2,
	cherryblossom.before_x2, cherryblossom.before_y2, cherryblossom.before_rotate2);
	cherryblossom.x2 = numArray2[0];
	cherryblossom.y2 = numArray2[1];
	cherryblossom.rotate2 = numArray2[2];

	let numArray3 = cherryblossom_move(cherryblossom.size, cherryblossom.x3, cherryblossom.y3, cherryblossom.rotate3,
	cherryblossom.before_x3, cherryblossom.before_y3, cherryblossom.before_rotate3);
	cherryblossom.x3 = numArray3[0];
	cherryblossom.y3 = numArray3[1];
	cherryblossom.rotate3 = numArray3[2];

	let numArray4 = cherryblossom_move(cherryblossom.size, cherryblossom.x4, cherryblossom.y4, cherryblossom.rotate4,
	cherryblossom.before_x4, cherryblossom.before_y4, cherryblossom.before_rotate4);
	cherryblossom.x4 = numArray4[0];
	cherryblossom.y4 = numArray4[1];
	cherryblossom.rotate4 = numArray4[2];

	let numArray5 = cherryblossom_move(cherryblossom.size, cherryblossom.x5, cherryblossom.y5, cherryblossom.rotate5,
	cherryblossom.before_x5, cherryblossom.before_y5, cherryblossom.before_rotate5);
	cherryblossom.x5 = numArray5[0];
	cherryblossom.y5 = numArray5[1];
	cherryblossom.rotate5 = numArray5[2];

	let numArray6 = cherryblossom_move(cherryblossom.size, cherryblossom.x6, cherryblossom.y6, cherryblossom.rotate6,
	cherryblossom.before_x6, cherryblossom.before_y6, cherryblossom.before_rotate6);
	cherryblossom.x6 = numArray6[0];
	cherryblossom.y6 = numArray6[1];
	cherryblossom.rotate6 = numArray6[2];

	let numArray7 = cherryblossom_move(cherryblossom.size, cherryblossom.x7, cherryblossom.y7, cherryblossom.rotate7,
	cherryblossom.before_x7, cherryblossom.before_y7, cherryblossom.before_rotate7);
	cherryblossom.x7 = numArray7[0];
	cherryblossom.y7 = numArray7[1];
	cherryblossom.rotate7 = numArray7[2];

	let numArray8 = cherryblossom_move(cherryblossom.size, cherryblossom.x8, cherryblossom.y8, cherryblossom.rotate8,
	cherryblossom.before_x8, cherryblossom.before_y8, cherryblossom.before_rotate8);
	cherryblossom.x8 = numArray8[0];
	cherryblossom.y8 = numArray8[1];
	cherryblossom.rotate8 = numArray8[2];

	let numArray9 = cherryblossom_move(cherryblossom.size, cherryblossom.x9, cherryblossom.y9, cherryblossom.rotate9,
	cherryblossom.before_x9, cherryblossom.before_y9, cherryblossom.before_rotate9);
	cherryblossom.x9 = numArray9[0];
	cherryblossom.y9 = numArray9[1];
	cherryblossom.rotate9 = numArray9[2];

	let numArray10 = cherryblossom_move(cherryblossom.size, cherryblossom.x10, cherryblossom.y10, cherryblossom.rotate10,
	cherryblossom.before_x10, cherryblossom.before_y10, cherryblossom.before_rotate10);
	cherryblossom.x10 = numArray10[0];
	cherryblossom.y10 = numArray10[1];
	cherryblossom.rotate10 = numArray10[2];

	let numArray11 = cherryblossom_move(cherryblossom.size, cherryblossom.x11, cherryblossom.y11, cherryblossom.rotate11,
	cherryblossom.before_x11, cherryblossom.before_y11, cherryblossom.before_rotate11);
	cherryblossom.x11 = numArray11[0];
	cherryblossom.y11 = numArray11[1];
	cherryblossom.rotate11 = numArray11[2];
}

function cherryblossom_move( cherryblossom_size, cherryblossom_x, cherryblossom_y, cherryblossom_rotate, 
								cherryblossom_before_x,  cherryblossom_before_y, cherryblossom_before_rotate) {
	if ((cherryblossom_x >= cherryblossom_before_x && 1472 >= cherryblossom_x) && (cherryblossom_y >= cherryblossom_before_y && 752 >= cherryblossom_y)) {
		// let rnd1 = Math.floor(Math.random() * 2);
		// let rnd2 = Math.floor(Math.random() * 2);
		cherryblossom_x += 0.5;
		cherryblossom_y += 1;
		cherryblossom_rotate += 5;
		const _translateX = cherryblossom_x + cherryblossom_size/2;
		const _translateY = cherryblossom_y + cherryblossom_size/2;
		ctx.save();
		ctx.translate( _translateX, _translateY);
		ctx.rotate( cherryblossom_rotate * Math.PI / 180 );
		ctx.translate( -1*_translateX, -1*_translateY);
		ctx.drawImage(cherryblossom.img, cherryblossom_x, cherryblossom_y);
		ctx.restore();
		return [cherryblossom_x, cherryblossom_y, cherryblossom_rotate];
	} else {
		return [cherryblossom_before_x, cherryblossom_before_y, cherryblossom_before_rotate];
	}
}