//canvasの設定
// console.log("hakureijinjya.js");
let canvas = document.getElementById('canvas');
canvas.width = 1472; //canvasの横幅
canvas.height = 752; //canvasの縦幅

// let el = document.getElementById("canvas");

//コンテキストを取得
let ctx = canvas.getContext('2d');

//博麗神社画像を作成
let map_hakureijinjya = new Object();
map_hakureijinjya.img = new Image();
map_hakureijinjya.img.src = 'images/stage01.png';
map_hakureijinjya.x = 0;
map_hakureijinjya.y = 0;
map_hakureijinjya.before_x = 0;
map_hakureijinjya.before_y = 0;
map_hakureijinjya.kougekiyouohuda_x = 0;
map_hakureijinjya.kougekiyouohuda_y = 0;
map_hakureijinjya.enemy01_kougekiyoudanmaku_x = 0;
map_hakureijinjya.enemy01_kougekiyoudanmaku_y = 0;

//調理テーブルの影画像とプロパティの作成
let cookingtable_shadow = new Image();
cookingtable_shadow.src = 'images/cookingtable_shadow.png';

//調理テーブルとプロパティの作成
let cookingtable = new Image();
cookingtable.src = 'images/cookingtable.png';

//調理とプロパティの作成
let cooking = new Image();
cooking.src = 'images/cooking.png';

//座布団画像とプロパティの作成
let zabuton = new Image();
zabuton.src = 'images/zabuton.png';

//炬燵の影画像とプロパティの作成
let kotatu_shadow = new Image();
kotatu_shadow.src = 'images/kotatu_shadow.png';

//炬燵画像とプロパティの作成
let kotatu = new Object();
kotatu.img = new Image();
kotatu.img.src = 'images/kotatu.png';
// 炬燵の上画像表示フラグ(true)
kotatu.upimgFlg = false;


//炬燵(up)画像とプロパティの作成
// let kotatu_up = new Image();
// kotatu_up.src = 'images/kotatu_up.png';

//食事(朝食)画像とプロパティの作成
let breakfast = new Image();
breakfast.src = 'images/breakfast.png';

//急須画像とプロパティの作成
let kyusu = new Image();
kyusu.src = 'images/kyusu.png';

//アクションポイント画像を作成
let actionpoint = new Image();
actionpoint.src = 'images/actionpoint.png';

//霊夢修行地面エフェクト画像を作成
let reimu_training_effect_background = new Image();
reimu_training_effect_background.src = 'images/reimu_training_effect_background.png';

//霊夢画像とプロパティの作成
let reimu = new Object();
reimu.img = new Image();
reimu.img.src = 'images/reimu.png';
reimu.respawn_x = 736; //x=736
reimu.respawn_y = 144; //y=144
reimu.x = reimu.respawn_x;
reimu.y = reimu.respawn_y;
// 霊夢ポジション
reimu.pos_x = reimu.x + 32*1;
reimu.pos_y = reimu.y + 16*7;
reimu.start_x = reimu.x + 48;
reimu.end_x = reimu.x + 80;
reimu.start_y = reimu.y + 32;
reimu.end_y = reimu.y + 128;
reimu.move = 0;
//敵01が霊夢へ接近する位置
reimu.reimu_enemy01_x = reimu.x + 32;
reimu.reimu_enemy01_y = reimu.y + (16*3);
//霊夢の幅と高さ
reimu.size_width = 128; //width=115
reimu.size_height = 144; //height=133
//霊夢の向き(0:down 1:right 2:up 3:left)
reimu.direction = 0;
//霊夢のアニメーション。1が通常。0～2を切り替えることで、歩いているアニメーションを作ることができる
reimu.animation = 1;
//霊夢のアニメーションの為の変数
reimu.toggleForAnimation = 0;
//霊夢がしゃべるテキストフィールドの表示のON・OFF切り替え
reimu.text_actionRange_start_x = 0;
reimu.text_actionRange_end_x = 0;
reimu.text_actionRange_start_y = 0;
reimu.text_actionRange_end_y = 0;
reimu.textFlg = false;
reimu.textcount = 0;
reimu.textcount2 = 0;
reimu.text = "";
reimu.randomTextFlg = false;
reimu.text_viewCount = 0;
reimu.text_viewCount_1 = 0;
//霊夢がしゃべるアニメーションの為の変数
// reimu.toggleForSpeakingAnimation = 0;
reimu.speakCount = 0;
//霊夢が瞬きするアニメーションの為の変数
reimu.blinkCount = 0;
//霊夢がactionpointに移動した時、アニメーション開始用フラグ
reimu.toggleForactionpointAnimation = 0;
reimu.actionpointCount = 0;
//霊夢が南庭のactionpointに移動し、霊夢にタッチした際に動作するフラグ
reimu.actionpointFlg_training = false;
reimu.actionpointFlg_trainingEffect = false;
reimu.actionpointTextFlg = false;
//霊夢が台所のactionpointに移動した時、調理モードを開始
reimu.actionpointFlg_cooking = false;
reimu.cookingCount = 0;
reimu.cookingCount2 = 0;
//霊夢が居間のactionpointに移動した時、食事モードを開始
reimu.actionpointFlg_eat = false;
reimu.eat_HpRecoveryCount = 0;
reimu.eatCount = 0;
reimu.eatCount2 = 0;
reimu.eatCount3 = 0;
reimu.eatCount4 = 0;
reimu.eatCount5 = 0;
reimu.eatCount6 = 0;
//霊夢が寝室のactionpointに移動した時、スリープモードを開始
reimu.actionpointFlg_sleep = false;
reimu.sleep_HpRecoveryCount = 0;
//霊夢の就寝時の位置
reimu.sleep_x = 32*18;
reimu.sleep_y = 16*16;
//霊夢が縁側のactionpointに移動した時、休憩モードを開始
reimu.actionpointFlg_break = false;
reimu.break_HpRecoveryCount = 0;
reimu.beak_toggleForactionpointAnimation = 0;
reimu.beak_toggleForactionpointAnimation2 = 0;
// reimu.breakCount = 0;
// reimu.breakCount2 = 0;
//霊夢のステータス
reimu.statusText = "";
reimu.name = php_character_name;
reimu.lv = Number(php_lv);
reimu.exp = 0;
reimu.max_hp = 0;
reimu.hp = 0;
reimu.max_mp = 0;
reimu.mp = 0;
reimu.str = 0;
reimu.vit = 0;
reimu.agi = 0;
reimu.dex = 0;
reimu.nextLv = reimu.lv + 1;
reimu.nextExp = 0;
reimu.nextHp = 0;
reimu.nextMp = 0;
reimu.nextStr = 0;
reimu.nextVit = 0;
reimu.nextAgi = 0;
reimu.nextDex = 0;
reimu.score = 0;
reimu.best_score = 0;
reimu.top_score = 0;

//actionpoint(台所)に入った時の霊夢の下半身画像の作成
let reimu_lowerbody = new Image();
reimu_lowerbody.src = 'images/reimu_lowerbody.png';

//陰陽玉画像とプロパティの作成
let onmyoudama = new Object();
onmyoudama.img = new Image();
onmyoudama.img.src = 'images/onmyoudama.png';
onmyoudama.x = reimu.x - 16;
onmyoudama.y = reimu.y + 16;
//陰陽玉の幅と高さ
onmyoudama.size_width = 26;
onmyoudama.size_height = 32;
//陰陽玉の向き(0)
onmyoudama.direction = 0;
//陰陽玉のアニメーション。0～15
onmyoudama.animation = 0;
//陰陽玉のアニメーションスピード制御
onmyoudama.count = 0;

//陰陽玉2画像とプロパティの作成
let onmyoudama2 = new Object();
onmyoudama2.img = new Image();
onmyoudama2.img.src = 'images/onmyoudama.png';
onmyoudama2.x = reimu.x + 112;
onmyoudama2.y = reimu.y + 16;
//陰陽玉2の幅と高さ
onmyoudama2.size_width = 26;
onmyoudama2.size_height = 32;
//陰陽玉2の向き(0)
onmyoudama2.direction = 0;
//陰陽玉2のアニメーション。0～15
onmyoudama2.animation = 7;
//陰陽玉2のアニメーションスピード制御
onmyoudama2.count = 0;

//霊夢のゲージ画像とプロパティの作成
let gauge = new Object();
gauge.img = new Image();
gauge.img.src = 'images/gauge.png';
// gauge.x = reimu.x + 32;
gauge.x = reimu.x;
// gauge.y = reimu.y;
gauge.y = reimu.y - 16;
//霊夢のゲージの幅と高さ
// gauge.size_width = 64;
gauge.size_width = 96;
// gauge.size_height = 7;
gauge.size_height = 32;
//霊夢のゲージの向き
gauge.direction = 0;
//霊夢のゲージのアニメーション
gauge.animation = 0;
//霊夢のゲージのアニメーションスピード制御
gauge.count = 0;

//霊夢のHPゲージ画像とプロパティの作成
let hp_gauge = new Object();
hp_gauge.img = new Image();
hp_gauge.img.src = 'images/hp_gauge.png';
hp_gauge.x = reimu.x + 32;
hp_gauge.y = reimu.y;
//霊夢のHPゲージの幅と高さ
hp_gauge.size_width = 64;
hp_gauge.size_height = 7;
//霊夢のHPゲージの向き
hp_gauge.direction = 0;
//霊夢のHPゲージのアニメーション
hp_gauge.animation = 0;
//霊夢のHPゲージのアニメーションスピード制御
hp_gauge.count = 0;
//霊夢のHPゲージテキスト表示
// hp_gauge.text = 'HP';

//霊夢のLEVEL画像とプロパティの作成
let level = new Object();
level.img = new Image();
level.img.src = 'images/level.png';
level.x = reimu.x + 58;
level.y = reimu.y - 16;
//霊夢のLEVELの幅と高さ
level.size_width = 12;
level.size_height = 16;
//霊夢のLEVELの向き
level.direction = 0;
//霊夢のLEVELのアニメーション
level.animation = 1;
//霊夢のLEVELの桁数
level.ketasu = 0;

//霊夢のLEVELUP画像とプロパティの作成
let levelup = new Object();
levelup.img = new Image();
levelup.img.src = 'images/levelup.png';
levelup.x = reimu.x;
levelup.y = reimu.y - 32;
//霊夢のLEVELUPの幅と高さ
levelup.size_width = 128;
levelup.size_height = 32;
//霊夢のLEVELUPの向き
levelup.direction = 0;
//霊夢のLEVELUPのアニメーション
levelup.animation = 0;
//霊夢のLEVELUP表示のフラグ
levelup.flg = false;
//霊夢のLEVELUP表示時間カウント
levelup.count = 0;
//霊夢のLEVELUP複製の入れ物
let levelup_array = [];

//霊夢のEXPUP画像とプロパティの作成
let expup = new Object();
expup.img = new Image();
expup.img.src = 'images/expup.png';
expup.x = reimu.x + 32;
expup.y = reimu.y - 16;
//霊夢のEXPUPの幅と高さ
expup.size_width = 64;
expup.size_height = 16;
//霊夢のEXPUPの向き
expup.direction = 0;
//霊夢のEXPUPのアニメーション
expup.animation = 0;
//霊夢のEXPUP表示のフラグ
expup.flg = false;
//霊夢のEXPUP表示時間カウント
expup.count = 0;
//霊夢のEXPUP複製の入れ物
let expup_array = [];

//キャラクターのステータス情報をmysqlから取得する
let xhr = new XMLHttpRequest();
// xhr.open('POST', './characters_status_select.php');
xhr.open('POST', './db/characters_status_select.php');
xhr.setRequestHeader('content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
xhr.send(`user_id=${php_user_id}`);
xhr.onreadystatechange = function() {
	if(xhr.readyState === 4 && xhr.status === 200) {
		var ar=(JSON.parse(xhr.responseText ||"null"));
		// console.log(`position_x: ${ar['position_x']}, position_y: ${ar['position_y']}`);
		// console.log("キャラクターのステータス取得しました");
		reimu.name = ar['character_name'];
		reimu.lv = ar['lv'];
		reimu.exp = ar['exp'];
		reimu.max_hp = ar['max_hp'];
		reimu.hp = ar['hp'];
		reimu.max_mp = ar['max_mp'];
		reimu.mp = ar['mp'];
		reimu.str = ar['str'];
		reimu.vit = ar['vit'];
		reimu.agi = ar['agi'];
		reimu.dex = ar['dex'];
		reimu.score = ar['score'];
		reimu.best_score = ar['best_score'];
		reimu.nextLv = reimu.lv + 1;
	}
}

// Lv10に達するまで、次のレベルのステータス情報をmysqlから取得する
let xhr2 = new XMLHttpRequest();
if (reimu.lv < 10) {
	xhr2.open('POST', './db/characters_parameters_select.php');
	xhr2.setRequestHeader('content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
	xhr2.send(`character_name=${reimu.name}&lv=${reimu.nextLv}`);
	xhr2.onreadystatechange = function() {
		if(xhr2.readyState === 4 && xhr2.status === 200) {
			let ar=(JSON.parse(xhr2.responseText ||"null"));
			// console.log("次のレベルのステータスを取得しました");
			reimu.nextExp = ar['exp'];
			reimu.nextHp = ar['hp'];
			reimu.nextMp = ar['mp'];
			reimu.nextStr = ar['str'];
			reimu.nextVit = ar['vit'];
			reimu.nextAgi = ar['agi'];
			reimu.nextDex = ar['dex'];
		}
	}
}

//アカウント全体のトップスコア情報をmysqlから取得する
let xhr3 = new XMLHttpRequest();
top_score_select ();


//スコア更新時用
let xhr4 = new XMLHttpRequest();

//霊夢のテキストフィールド画像を作成
let reimuText = new Object();
reimuText.img = new Image();
reimuText.img.src = 'images/reimu_text.png';
reimuText.x = 0;
reimuText.y = 0;
reimuText.size_width = 128;
reimuText.size_height = 64;
reimuText.rnd = 0;

//先代巫女のテキストフィールド画像を作成
let sendaimikoText = new Object();
sendaimikoText.img = new Image();
sendaimikoText.img.src = 'images/reimu_text.png';
sendaimikoText.x = 0;
sendaimikoText.y = 0;
sendaimikoText.size_width = 128;
sendaimikoText.size_height = 64;

//魔理沙画像とプロパティの作成
let marisa = new Object();
marisa.img = new Image();
marisa.img.src = 'images/marisa.png';
marisa.x = 32*25;
marisa.y = 16*25;
//魔理沙の幅と高さ
marisa.size_width = 128;
marisa.size_height = 144;
//魔理沙の向き
marisa.direction = 0;
//魔理沙のアニメーション
marisa.animation = 0;
marisa.toggleForactionpointAnimation = 0;
//霊夢が台所のactionpointに移動した時、魔理沙の調理モードを開始
marisa.speakCount = 0;
marisa.blinkCount = 0;
marisa.cookingCount = 0;
marisa.cookingCount2 = 0;

//actionpoint(台所)に入った時の魔理沙の下半身画像の作成
let marisa_lowerbody = new Image();
marisa_lowerbody.src = 'images/marisa_lowerbody.png';

//魔理沙の魔法帽子画像とプロパティの作成
let marisa_magic_hat = new Image();
marisa_magic_hat.src = 'images/marisa_magic_hat.png';

//アリス画像とプロパティの作成
let alice = new Object();
alice.img = new Image();
alice.img.src = 'images/alice.png';
alice.x = 32*33;
alice.y = 16*1;
//アリスの幅と高さ
alice.size_width = 128;
alice.size_height = 144;
//アリスの向き
alice.direction = 0;
//アリスのアニメーション
alice.animation = 0;
alice.toggleForactionpointAnimation = 0;
//霊夢が台所のactionpointに移動した時、アリスの調理モードを開始
alice.speakCount = 0;
alice.blinkCount = 0;
alice.cookingCount = 0;
alice.cookingCount2 = 0;

//actionpoint(台所)に入った時のアリスの下半身画像の作成
let alice_lowerbody = new Image();
alice_lowerbody.src = 'images/alice_lowerbody.png';

//先代巫女画像とプロパティの作成
let sendaimiko = new Object();
sendaimiko.img = new Image();
sendaimiko.img.src = 'images/sendaimiko.png';
sendaimiko.x = 32*32;
sendaimiko.y = 16*16;
//先代巫女のポジション
sendaimiko.pos_x = sendaimiko.x + 32*1;
sendaimiko.pos_y = sendaimiko.y + 16*7;
//先代巫女の幅と高さ
sendaimiko.size_width = 128;
sendaimiko.size_height = 144;
//先代巫女の向き
sendaimiko.direction = 0;
//先代巫女のアニメーション。
sendaimiko.animation = 0;
//先代巫女の食事モードを開始
sendaimiko.eatCount = 0;
sendaimiko.eatCount2 = 0;
sendaimiko.eatCount3 = 0;
sendaimiko.eatCount4 = 0;
sendaimiko.eatCount5 = 0;
sendaimiko.eatCount6 = 0;
//先代巫女がしゃべるテキストフィールドの表示のON・OFF切り替え
// sendaimiko.text_actionRange_start_x = 0;
// sendaimiko.text_actionRange_end_x = 0;
// sendaimiko.text_actionRange_start_y = 0;
// sendaimiko.text_actionRange_end_y = 0;
// 先代巫女が食事中フラグ(true)
sendaimiko.eatFlg = false;
// 先代巫女食事中での会話フラグ
sendaimiko.textFlg = false;
// sendaimiko.textcount = 0;
sendaimiko.text = "";
sendaimiko.statusText = "";
// sendaimiko.randomTextFlg = false;
sendaimiko.text_viewCount = 0;
sendaimiko.text_viewCount_1 = 0;
//先代巫女がしゃべるアニメーションの為の変数
sendaimiko.speakCount = 0;
//先代巫女が瞬きするアニメーションの為の変数
sendaimiko.blinkCount = 0;
// 先代巫女睡眠中フラグ(ture)
sendaimiko.sleepFlg = false;
// 先代巫女のPC操作制御
sendaimiko.pcAnimationCount = 0;
sendaimiko.pcAnimationCount2 = 0;

//先代巫女の手元画像とプロパティの作成
let sendaimiko_hand = new Object();
sendaimiko_hand.img = new Image();
sendaimiko_hand.img.src = 'images/sendaimiko_hand.png';
sendaimiko_hand.x = 32*32;
sendaimiko_hand.y = 16*16;
//先代巫女の手元の幅と高さ
sendaimiko_hand.size_width = 128;
sendaimiko_hand.size_height = 144;
//先代巫女の手元の向き
sendaimiko_hand.direction = 0;
//先代巫女の手元のアニメーション。
sendaimiko_hand.animation = 0;

//奉納箱画像を作成
let hounoubako = new Image();
hounoubako.src = "images/hounoubako.png";

//おみくじ箱画像を作成
let omikuzibako = new Object();
omikuzibako.img = new Image();
omikuzibako.img.src = "images/omikuzibako.png";
omikuzibako.mouseoverFlg = false;

//おみくじ画像を作成
let omikuzi = new Object();
omikuzi.img = new Image();
omikuzi.img.src = "images/omikuzi.png";
omikuzi.displayFlg = false;
omikuzi.rnd = 0;
omikuzi.count = 0;
// omikuzi.x = 192;
// omikuzi.y = 1036;
omikuzi.x = 32*20;
omikuzi.y = 16*2;
//おみくじの幅と高さ
omikuzi.size_width = 192;
omikuzi.size_height = 481;
omikuzi.scale = 0;

//博麗神社の夜0時～5時台
let map_night0 = new Image();
map_night0.src = 'images/stage01_night0.png';

//博麗神社の朝6時～8時台
let map_morning6 = new Image();
map_morning6.src = 'images/stage01_morning6.png';

//博麗神社の朝(くもり)6時～12時台
let map_morningCloud6 = new Image();
map_morningCloud6.src = 'images/stage01_morningCloud6.png';

//博麗神社の午後15時～17時台
let map_afternoon15 = new Image();
map_afternoon15.src = 'images/stage01_afternoon15.png';

//博麗神社の午後(くもり)15時～17時台
let map_afternoonCloud15 = new Image();
map_afternoonCloud15.src = 'images/stage01_afternoonCloud15.png';

//博麗神社の夜18時～23時台
let map_night18 = new Image();
map_night18.src = 'images/stage01_night18.png';

//霊夢修行エフェクト画像を作成
let reimu_training_effect = new Image();
reimu_training_effect.src = 'images/reimu_training_effect.png';

//霊夢修行エフェクト魂画像を作成
let reimu_training_effect_soul = new Object();
reimu_training_effect_soul.img = new Image();
reimu_training_effect_soul.img.src = 'images/reimu_training_effect_soul.png';
reimu_training_effect_soul.x = 32*22;
reimu_training_effect_soul.y = 16*41;
reimu_training_effect_soul.rnd = 0;
// reimu_training_effect_soul.flg = false;
reimu_training_effect_soul.count = 0;
reimu_training_effect_soul.count2 = 0;
reimu_training_effect_soul.count3 = 0;
//霊夢修行エフェクト魂複製の入れ物
let reimu_training_effect_soul_array = [];

//ボタン画像を作成
let btn_up = new Object();
btn_up.img = new Image();
btn_up.img.src = 'images/btn_up.png';
let btn_down = new Object();
btn_down.img = new Image();
btn_down.img.src = 'images/btn_down.png';
let btn_left = new Object();
btn_left.img = new Image();
btn_left.img.src = 'images/btn_left.png';
let btn_right = new Object();
btn_right.img = new Image();
btn_right.img.src = 'images/btn_right.png';
//ボタンサイズ
btn_size = 90;
//ボタンの状態(0:通常時 1:押下時)
btn_up.situation = 0;
btn_down.situation = 0;
btn_left.situation = 0;
btn_right.situation = 0;

//キーボードのオブジェクトを作成
let key = new Object();
key.left = false;
key.up = false;
key.down = false;
key.right = false;
key.push = '';

//方向ボタンが押されているかどうか
let arrow = {
	up: false,
	down: false,
	left: false,
	right: false
};

//攻撃ボタン画像を作成
let kougekibtn = new Object();
kougekibtn.img = new Image();
kougekibtn.img.src = 'images/kougekibotan.png';
//攻撃ボタンサイズ
kougekibtn.size_width = 160;
kougekibtn.size_height = 165;
kougekibtn.x = 32*41;
kougekibtn.y = 16*35;
//ボタンの状態(0:通常時 1:押下時)
kougekibtn.situation = 0;
kougekibtn.flg = false;
kougekibtn.count = 0;

//攻撃用お札画像を作成
let kougekiyouohuda = new Object();
kougekiyouohuda.img = new Image();
kougekiyouohuda.img.src = 'images/kougekiyouohuda.png';
//攻撃用お札サイズ
kougekiyouohuda.size_width = 49;
kougekiyouohuda.size_height = 21;
kougekiyouohuda.x = 0;
kougekiyouohuda.y = 0;
kougekiyouohuda.direction = 0;
kougekiyouohuda.animation = 0;
kougekiyouohuda.keepDirection = 0;
kougekiyouohuda.flg = false;
kougekiyouohuda.syokiitiFlg = false;
let kougekiyouohuda_array = [];

//敵01画像とプロパティの作成
let enemy_01 = new Object();
enemy_01.img = new Image();
enemy_01.img.src = 'images/enemy01.png';
enemies_appearancePosition();
// enemy_01.x = 512; //x=736
// enemy_01.y = 288; //y=144
enemy_01.map_hakureijinjya_enemy01_x = 0;
enemy_01.map_hakureijinjya_enemy01_y = 0;
enemy_01.before_x = 0;
enemy_01.before_y = 0;
enemy_01.houkouChange = 0;
enemy_01.houkouChangeFlg = false;
enemy_01.houkouChangeFlgCount = 0;
enemy_01.houkouChangeFlgCount2 = 0;
// 回転切り替え
enemy_01.rotateChange = 0;
enemy_01.rotateChangeCount = 0;
//敵01のあたり判定範囲を設定
enemy_01.start_x =  enemy_01.x + 16;
enemy_01.end_x = enemy_01.x + 48;
enemy_01.start_y =  enemy_01.y + 32;
enemy_01.end_y = enemy_01.y + 56;
enemy_01.center_x = enemy_01.x + 32;
enemy_01.center_y = enemy_01.y + 40;
// enemy_01.move = 0;
//敵01の幅と高さ
enemy_01.size_width = 64;
enemy_01.size_height = 96;
//敵01の向き(0:down 1:right 2:up 3:left)
enemy_01.direction = 0;
//敵01のアニメーション。1が通常。0～2を切り替えることで、歩いているアニメーションを作ることができる
enemy_01.animation = 0;
//敵表示フラグ
// enemy_01.flg = true;
//敵移動カウント
// enemy_01.count = 0;
//敵の向き
// enemy_01.houkou = '';
//敵のアニメーション切り替え用フラグ
enemy_01.toggleForAnimation = 0;
enemy_01.actionpointCount = 0;

//敵01のピチューン画像とプロパティの作成
let pityun_01 = new Object();
pityun_01.img = new Image();
pityun_01.img.src = 'images/pityun_enemy_01.png';
pityun_01.x = 0;
pityun_01.y = 0;
//敵01のピチューンの幅と高さ
pityun_01.size = 32;
//敵01のピチューンの向き
pityun_01.direction = 0;
//敵01のピチューンのアニメーション
pityun_01.animation = 0;
//敵のピチューン表示フラグ
pityun_01.flg = false;

//敵攻撃用弾幕画像を作成
let enemy01_danmaku = new Object();
enemy01_danmaku.img = new Image();
enemy01_danmaku.img.src = 'images/enemy01_danmaku.png';
//敵攻撃用弾幕サイズ
enemy01_danmaku.size_width = 32;
enemy01_danmaku.size_height = 48;
enemy01_danmaku.x = 0;
enemy01_danmaku.y = 0;
enemy01_danmaku.direction = 0;
enemy01_danmaku.animation = 0;
enemy01_danmaku.keepDirection = 0;
// enemy01_danmaku.flg = true;
enemy01_danmaku.flg = false;
enemy01_danmaku.syokiitiFlg = false;
enemy01_danmaku.houkou = '';
// let enemy01_danmaku_array = [];

//霊夢のピチューン画像とプロパティの作成
let pityun_reimu = new Object();
pityun_reimu.img = new Image();
pityun_reimu.img.src = 'images/pityun_reimu.png';
pityun_reimu.x = 0;
pityun_reimu.y = 0;
pityun_reimu.center_x = pityun_reimu.x + 16;
pityun_reimu.center_y = pityun_reimu.y + 16;
pityun_reimu.move = 0;
//霊夢のピチューンの幅と高さ
pityun_reimu.size = 32;
//霊夢のピチューンの向き
pityun_reimu.direction = 0;
//霊夢のピチューンのアニメーション
pityun_reimu.animation = 0;
//霊夢のピチューン表示フラグ
pityun_reimu.flgCount = 0; //(0: 初期、1: 表示、2:非表示)
//霊夢のピチューン数制御
pityun_reimu.count = 0;
pityun_reimu.count2 = 0;
pityun_reimu.count3 = 0;
//霊夢のピチューン複製の入れ物
let pityun_reimu_array = [];

//先代巫女の敷布団画像を作成
let sleep_shikibuton_sendaimiko = new Image();
sleep_shikibuton_sendaimiko.src = "images/sleep_shikibuton_sendaimiko.png";

//霊夢の敷布団画像を作成
let sleep_shikibuton = new Image();
sleep_shikibuton.src = "images/sleep_shikibuton.png";

//先代巫女の布団画像を作成
let sleep_huton_sendaimiko = new Object();
sleep_huton_sendaimiko.img = new Image();
sleep_huton_sendaimiko.img.src = "images/sleep_huton_sendaimiko.png";
sleep_huton_sendaimiko.x = 32*22;
sleep_huton_sendaimiko.y = 16*11;
//先代巫女の布団の幅と高さ
sleep_huton_sendaimiko.size_width = 288;
sleep_huton_sendaimiko.size_height = 144;
//先代巫女の布団の向き
sleep_huton_sendaimiko.direction = 0;
//先代巫女の布団のアニメーション
sleep_huton_sendaimiko.animation = 0;
sleep_huton_sendaimiko.count1 = 0;
sleep_huton_sendaimiko.count2 = 0;
sleep_huton_sendaimiko.count3 = 0;
sleep_huton_sendaimiko.count4 = 0;

//霊夢の布団画像を作成
let sleep_huton = new Object();
sleep_huton.img = new Image();
sleep_huton.img.src = "images/sleep_huton.png";
sleep_huton.x = 32*18;
sleep_huton.y = 16*15;
//霊夢の布団の幅と高さ
sleep_huton.size_width = 288;
sleep_huton.size_height = 144;
//霊夢の布団の向き
sleep_huton.direction = 0;
//霊夢の布団のアニメーション
sleep_huton.animation = 0;
sleep_huton.count1 = 0;
sleep_huton.count2 = 0;
sleep_huton.count3 = 0;
sleep_huton.count4 = 0;

//クッキングボードの画像とプロパティの作成
let cookingboard = new Object();
cookingboard.img = new Image();
cookingboard.img.src = 'images/cookingboard.png';
cookingboard.x = 32*10;
cookingboard.y = 16*10;
cookingboard.flg = false;
cookingboard.flgCount = 0;
//クッキングボードのあたり判定範囲を設定
cookingboard.start_x =  cookingboard.x;
cookingboard.end_x = cookingboard.x + (32*26);
cookingboard.start_y =  cookingboard.y;
cookingboard.end_y = cookingboard.y + (16*26);

//皿の画像とプロパティの作成
let dish = new Object();
dish.img = new Image();
dish.img.src = 'images/dish.png';
// dish.flg = false;
// dish.flgCount = 0;

//皿の上の人参の画像とプロパティの作成
let dish_carrot = new Object();
dish_carrot.img = new Image();
dish_carrot.img.src = 'images/dish_carrot.png';
dish_carrot.x = 32*27;
dish_carrot.y = 16*13;
//皿の上の人参の幅と高さ
dish_carrot.size_width = 32*9;
dish_carrot.size_height = 16*8;
//皿の上の人参の向き
dish_carrot.direction = 0;
//皿の上の人参のアニメーション
dish_carrot.animation = 0;
dish_carrot.flg = false;
dish_carrot.animationNumber = 0;

//まな板の画像とプロパティの作成
let manaita = new Object();
manaita.img = new Image();
manaita.img.src = 'images/manaita.png';
// manaita.flg = false;
// manaita.flgCount = 0;

//真っ二つにした人参の下側の画像とプロパティの作成
let carrot_back = new Object();
carrot_back.img = new Image();
carrot_back.img.src = 'images/carrot_back.png';
carrot_back.flg = false;
// carrot_back.flgCount = 0;

//人参の葉の画像とプロパティの作成
let carrot_leaf = new Object();
carrot_leaf.img = new Image();
carrot_leaf.img.src = 'images/carrot_leaf.png';
carrot_leaf.flg = true;
// carrot_leaf.flgCount = 0;

//人参の画像とプロパティの作成
let carrot = new Object();
carrot.img = new Image();
carrot.img.src = 'images/carrot.png';
carrot.x = 32*15;
carrot.y = 16*19;
//人参の幅と高さ
carrot.size_width = 32*15;
carrot.size_height = 16*10;
//人参の向き
carrot.direction = 0;
//人参のアニメーション
carrot.animation = 0;
carrot.flg = false;
carrot.animationNumber = 0;
carrot.count = 0;

//真っ二つにした人参の上側の画像とプロパティの作成
let carrot_up = new Object();
carrot_up.img = new Image();
carrot_up.img.src = 'images/carrot_up.png';
carrot_up.x = 32*17;
carrot_up.y = 16*13;
//真っ二つにした人参の上側の幅と高さ
carrot_up.size_width = 32*13;
carrot_up.size_height = 16*7;
//真っ二つにした人参の上側の向き
carrot_up.direction = 0;
//真っ二つにした人参の上側のアニメーション
carrot_up.animation = 0;
carrot_up.flg = false;

//包丁の画像とプロパティの作成
let knife = new Object();
knife.img = new Image();
knife.img.src = 'images/knife.png';
knife.x = 32*16+22;
knife.y = 16*22+15;
//包丁の幅と高さ
knife.size_width = 32+14;
knife.size_height = 16*2+2;
//包丁の向き
knife.direction = 0;
//包丁のアニメーション
knife.animation = 0;
knife.flg = false;
knife.count = 0;
knife.count2 = 0;
//包丁のあたり判定範囲を設定
knife.start_x =  knife.x;
knife.end_x = knife.x + (32+14);
knife.start_y =  knife.y;
knife.end_y = knife.y + (16*2+2);

//クッキングボードのサブタイトルの画像とプロパティの作成
let cookingboard_subtitle = new Object();
cookingboard_subtitle.img = new Image();
cookingboard_subtitle.img.src = 'images/cookingboard_subtitle.png';
cookingboard_subtitle.x = 32*17;
cookingboard_subtitle.y = 16*12;
//クッキングボードのサブタイトルの幅と高さ
cookingboard_subtitle.size_width = 32*12;
cookingboard_subtitle.size_height = 16*2;
//クッキングボードのサブタイトルの向き
cookingboard_subtitle.direction = 0;
//クッキングボードのサブタイトルのアニメーション
cookingboard_subtitle.animation = 0;
// cookingboard_subtitle.flg = false;
// cookingboard_subtitle.flgCount = 0;

//クッキングボードのメニューの画像とプロパティの作成
let cookingboard_menu = new Object();
cookingboard_menu.img = new Image();
cookingboard_menu.img.src = 'images/cookingboard_menu.png';
cookingboard_menu.x = 32*18;
cookingboard_menu.y = 16*14;
//クッキングボードのメニューの幅と高さ
cookingboard_menu.size_width = 32*10;
cookingboard_menu.size_height = 16*3;
//クッキングボードのメニューの向き
cookingboard_menu.direction = 0;
//クッキングボードのメニューのアニメーション
cookingboard_menu.animation = 0;
// cookingboard_menu.flg = false;
// cookingboard_menu.flgCount = 0;

//包丁のタッチカウント画像とプロパティの作成
let cooking_restcounter = new Object();
cooking_restcounter.img = new Image();
cooking_restcounter.img.src = 'images/cooking_restcounter.png';
// cooking_restcounter.flg = false;
// cooking_restcounter.flgCount = 0;

//包丁のタッチ数画像とプロパティの作成
let cooking_restnumberoftimes = new Object();
cooking_restnumberoftimes.img = new Image();
cooking_restnumberoftimes.img.src = 'images/cooking_restnumberoftimes.png';
cooking_restnumberoftimes.x = 32*13+4;
cooking_restnumberoftimes.y = 16*12+2;
//包丁のタッチ数の幅と高さ
cooking_restnumberoftimes.size_width =24;
cooking_restnumberoftimes.size_height = 16*2;
//包丁のタッチ数の向き
cooking_restnumberoftimes.direction = 0;
//包丁のタッチ数のアニメーション
cooking_restnumberoftimes.animation = 0;
// cooking_restnumberoftimes.flg = false;
// cooking_restnumberoftimes.flgCount = 0;
//包丁のタッチ数の桁数
cooking_restnumberoftimes.ketasu = 0;
//包丁のタッチ可能数(最短34回)
cooking_restnumberoftimes.number = 34;
// cooking_restnumberoftimes.count = 90;

//クッキングボードの閉じるボタンの画像とプロパティの作成
let cookingboard_close = new Object();
cookingboard_close.img = new Image();
cookingboard_close.img.src = 'images/cookingboard_close.png';
cookingboard_close.x = 32*34+22;
cookingboard_close.y = 16*10+6;
//クッキングボードの閉じるボタンの幅と高さ
cookingboard_close.size_width = 36;
cookingboard_close.size_height = 36;
//クッキングボードの閉じるボタンの向き
cookingboard_close.direction = 0;
//クッキングボードの閉じるボタンのアニメーション
cookingboard_close.animation = 0;
// cookingboard_close.flg = false;
// cookingboard_close.flgCount = 0;

//クッキングステップ1の画像とプロパティの作成
let cooking_step1 = new Object();
cooking_step1.img = new Image();
cooking_step1.img.src = 'images/cooking_step1.png';
cooking_step1.x = 32*10;
cooking_step1.y = 16*15;
//クッキングステップ1の幅と高さ
cooking_step1.size_width = 32*9;
cooking_step1.size_height = 16*21;
//クッキングステップ1の向き
cooking_step1.direction = 0;
//クッキングステップ1のアニメーション
cooking_step1.animation = 0;
cooking_step1.flg = false;

//クッキングステップ2の画像とプロパティの作成
let cooking_step2 = new Object();
cooking_step2.img = new Image();
cooking_step2.img.src = 'images/cooking_step2.png';
cooking_step2.x = 32*18;
cooking_step2.y = 16*15;
//クッキングステップ2の幅と高さ
cooking_step2.size_width = 32*10;
cooking_step2.size_height = 16*21;
//クッキングステップ2の向き
cooking_step2.direction = 0;
//クッキングステップ2のアニメーション
cooking_step2.animation = 0;
cooking_step2.flg = false;
// cooking_step2.flgCount = 0;

//クッキングステップ3の画像とプロパティの作成
let cooking_step3 = new Object();
cooking_step3.img = new Image();
cooking_step3.img.src = 'images/cooking_step3.png';
cooking_step3.x = 32*27;
cooking_step3.y = 16*15;
//クッキングステップ1の幅と高さ
cooking_step3.size_width = 32*9;
cooking_step3.size_height = 16*21;
//クッキングステップ1の向き
cooking_step3.direction = 0;
//クッキングステップ1のアニメーション
cooking_step3.animation = 0;
cooking_step3.flg = false;
// cooking_step3.flgCount = 0;

//クッキングのゲームオーバー画像とプロパティの作成
let cookinggameover_title = new Object();
cookinggameover_title.img = new Image();
cookinggameover_title.img.src = 'images/cookinggameover_title.png';
cookinggameover_title.x = 32*18;
cookinggameover_title.y = 16*15;
//クッキングのゲームオーバーの幅と高さ
cookinggameover_title.size_width = 32*11;
cookinggameover_title.size_height = 16*4;
//クッキングのゲームオーバーの向き
cookinggameover_title.direction = 0;
//クッキングのゲームオーバーのアニメーション
cookinggameover_title.animation = 0;

//クッキングのリトライ画像とプロパティの作成
let cookingretry_title = new Object();
cookingretry_title.img = new Image();
cookingretry_title.img.src = 'images/cookingretry_title.png';
cookingretry_title.x = 32*20;
cookingretry_title.y = 16*23;
//クッキングのリトライの幅と高さ
cookingretry_title.size_width = 32*7;
cookingretry_title.size_height = 16*4;
//クッキングのリトライの向き
cookingretry_title.direction = 0;
//クッキングのリトライのアニメーション
cookingretry_title.animation = 0;
cookingretry_title.flg = false;

//クッキングのクリアバー画像とプロパティの作成
let cookingclear_bar = new Object();
cookingclear_bar.img = new Image();
cookingclear_bar.img.src = 'images/cookingclear_bar.png';
cookingclear_bar.x = 32*10;
cookingclear_bar.y = 16*13;
//クッキングのクリアバーの幅と高さ
cookingclear_bar.size_width = 32*26;
cookingclear_bar.size_height = 16*9;
//クッキングのクリアバーの向き
cookingclear_bar.direction = 0;
//クッキングのクリアバーのアニメーション
cookingclear_bar.animation = 0;
cookingclear_bar.flg = false;

//クッキングのクリア時タイトル画像とプロパティの作成
let cookingclear_title = new Object();
cookingclear_title.img = new Image();
cookingclear_title.img.src = 'images/cookingclear_title.png';
cookingclear_title.x = 32*14;
cookingclear_title.y = 16*11;
//クッキングのクリア時タイトルの幅と高さ
cookingclear_title.size_width = 32*18;
cookingclear_title.size_height = 16*13;
//クッキングのクリア時タイトルの向き
cookingclear_title.direction = 0;
//クッキングのクリア時タイトルのアニメーション
cookingclear_title.animation = 0;
cookingclear_title.flg = false;
//クッキングのクリア時タイトルのスケール値とカウント
cookingclear_title.scale = 0;
cookingclear_title.countFlg = false;

//クッキングのクリア時のスター画像とプロパティの作成
let cooking_clearstar = new Object();
cooking_clearstar.img = new Image();
cooking_clearstar.img.src = 'images/cooking_clearstar.png';
cooking_clearstar.x = 32*16;
cooking_clearstar.y = 16*14;
//クッキングのクリア時のスターの幅と高さ
cooking_clearstar.size_width = 32*4;
cooking_clearstar.size_height = 16*7;
//クッキングのクリア時のスターの向き
cooking_clearstar.direction = 0;
//クッキングのクリア時のスターのアニメーション
cooking_clearstar.animation = 0;
//クッキングのクリア時のスターのスケール値とカウント
cooking_clearstar.scale = 0;
cooking_clearstar.count = 0;
cooking_clearstar.count2 = 0;
cooking_clearstar.count3 = 0;
cooking_clearstar.count4 = 0;
cooking_clearstar.rnd = 0;
cooking_clearstar.rnd2 = 0;
//クッキングのクリア時のスター複製の入れ物
let cooking_clearstar_array = [];

//SCOREゲージ画像とプロパティの作成
let scoreboard = new Image();
scoreboard.src = 'images/scoreboard.png';

//SCORENUMBER画像とプロパティの作成
let scorenumber = new Object();
scorenumber.img = new Image();
scorenumber.img.src = 'images/scorenumber.png';
scorenumber.x = 32*17+19;
scorenumber.y = 16*1+12;
//SCORENUMBERの幅と高さ
scorenumber.size_width = 34;
scorenumber.size_height = 40;
//SCORENUMBERの向き
scorenumber.direction = 0;
//SCORENUMBERのアニメーション
scorenumber.animation = 0;
//SCORENUMBERの桁数
scorenumber.ketasu = 0;

//BESTSCOREゲージ画像とプロパティの作成
let bestscoreboard = new Image();
bestscoreboard.src = 'images/bestscoreboard.png';

//BEST_SCORENUMBER画像とプロパティの作成
let best_scorenumber = new Object();
best_scorenumber.img = new Image();
best_scorenumber.img.src = 'images/topbest_scorenumber.png';
best_scorenumber.x = 32*21+1;
best_scorenumber.y = 16*0+2;
//BEST_SCORENUMBERの幅と高さ
best_scorenumber.size_width = 16;
best_scorenumber.size_height = 20;
//BEST_SCORENUMBERの向き
best_scorenumber.direction = 0;
//BEST_SCORENUMBERのアニメーション
best_scorenumber.animation = 0;
//BEST_SCORENUMBERの桁数
best_scorenumber.ketasu = 0;

//TOPSCOREゲージ画像とプロパティの作成
let topscoreboard = new Image();
topscoreboard.src = 'images/topscoreboard.png';

//TOP_SCORENUMBER画像とプロパティの作成
let top_scorenumber = new Object();
top_scorenumber.img = new Image();
top_scorenumber.img.src = 'images/topbest_scorenumber.png';
top_scorenumber.x = 32*13+21;
top_scorenumber.y = 16*0+2;
//TOP_SCORENUMBERの幅と高さ
top_scorenumber.size_width = 16;
top_scorenumber.size_height = 20;
//TOP_SCORENUMBERの向き
top_scorenumber.direction = 0;
//TOP_SCORENUMBERのアニメーション
top_scorenumber.animation = 0;
//TOP_SCORENUMBERの桁数
top_scorenumber.ketasu = 0;
//TOP_SCORENUMBERの起動フラグ
top_scorenumber.flg = false;
top_scorenumber.count = 0;

//メインループ
function main() {
	// console.log(`get_prefectureName: ${get_prefectureName}`);
    // console.log(`get_prefectureCode: ${get_prefectureCode}`);
	// console.log(`formattedDate: ${formattedDate}`);
	// console.log(`weatherText: ${weatherText}`);
	// console.log(`wind: ${wind}`);
	// console.log(`num: ${num}`);
	// console.log(`rphp_user_id: ${php_user_id}`);
	// console.log(`reimu.name: ${reimu.name}`);
	// console.log(`reimu.exp: ${reimu.exp}`);
	// console.log(`reimu.hp: ${reimu.hp}`);
	// console.log(`reimu.lv: ${reimu.lv}`);
	// console.log(`reimu.nextLv: ${reimu.nextLv}`);
	// console.log(`reimu.nextExp: ${reimu.nextExp}`);
	// console.log(`reimu.nextHp: ${reimu.nextHp}`);
	// console.log(`reimu.vit: ${reimu.vit}`);
	// console.log(`reimu.agi: ${reimu.agi}`);
	// console.log(`reimu.dex: ${reimu.dex}`);

	//時間取得(0～23時)
	let dd = new Date();
	let hh = dd.getHours();
	// console.log("main");
	//塗りつぶす色を指定
	ctx.fillStyle = "rgb( 0, 0, 0)";
	ctx.fillRect(0, 0, 1472, 752);
	//博麗神社マップ表示
	ctx.drawImage(map_hakureijinjya.img, 0, 0);

	//アクションポイント表示(台所)
	ctx.drawImage(actionpoint, 32*29, 16*9);

	//アクションポイント表示(居間)
	ctx.drawImage(actionpoint, 32*28, 16*22);

	///actionpoint(台所)に入った時の霊夢、魔理沙、アリスの下半身画像表示
	if (reimu.actionpointFlg_cooking) {
		ctx.drawImage(marisa_lowerbody, 32*30, 16*0);
		ctx.drawImage(alice_lowerbody, 32*33, 16*1);
		ctx.drawImage(reimu_lowerbody, 32*28, 16*2);
	}

	//調理テーブルの影画像表示
	ctx.drawImage(cookingtable_shadow, 32*29, 16*5);

	//調理テーブル画像表示
	ctx.drawImage(cookingtable, 32*29, 16*5);

	//actionpoint(台所)に入った時、調理画像表示
	if (reimu.actionpointFlg_cooking) {
		ctx.drawImage(cooking, 32*29, 16*5);
	}

	//座布団画像表示
	ctx.drawImage(zabuton, 32*28, 16*20);

	//炬燵の影画像表示
	ctx.drawImage(kotatu_shadow, 32*28, 16*20);

	//炬燵画像表示
	ctx.drawImage(kotatu.img, 32*28, 16*20);

	//アクションポイント表示(寝室)
	ctx.drawImage(actionpoint, 736, 336);
	//アクションポイント表示(縁側)
	ctx.drawImage(actionpoint, 920, 528);
	//アクションポイント表示(南庭)
	ctx.drawImage(actionpoint, 704, 640);

	//奉納箱を表示(X座標:192px, Y座標:480px, サイズ(幅):96px, サイズ(高さ):80px)
	ctx.drawImage(hounoubako, 192, 480);

	//おみくじ箱を表示(X座標:320px, Y座標:544px, サイズ:64px)
	if (omikuzibako.mouseoverFlg) {
		ctx.drawImage(omikuzibako.img,
			80,
			0,
			80,
			80,
			312,
			536,
			80,
			80
		);
	} else {
		ctx.drawImage(omikuzibako.img,
			0,
			0,
			80,
			80,
			312,
			536,
			80,
			80
		);
	}

	//キャラクターのステータス情報をmysqlへ保存する
	// var xhr = new XMLHttpRequest();
	// xhr.open('POST', './character_status_update.php');
	// xhr.setRequestHeader('content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
	// xhr.send( `user_id=${php_user_id}&position_x=${reimu.x}&position_y=${reimu.y}` );
	// xhr.onreadystatechange = function() {
	// 	if(xhr.readyState === 4 && xhr.status === 200) {
    //       	console.log("ステータスの保存が完了しました");
	// 	}
	// }

	//actionpoint(台所)に移動した時、調理モード実行
	if (reimu.x === (32*28) && reimu.y === (16*2)) {
		//敵の位置を場外に設定
		enemy_01.flg = false;
		//攻撃ボタンの発射を停止
		kougekibtn.flg = false;

		//霊夢がactionpoint(台所)に到着後、約１秒後にクッキングボードを表示
		if (cookingboard.flgCount === 30) {
			//クッキングボード表示(true)
			cookingboard.flg = true;
		} else if (cookingboard.flgCount < 30) {
			cookingboard.flgCount++;
		}

		//魔理沙の調理画像を設定
		marisa.direction = 1;
		marisa.animation = 0;
		marisa.x = 32*30;
		marisa.y = 16*0;

		//アリスの調理画像を設定
		alice.direction = 0;
		alice.animation = 0;
		alice.x = 32*33;
		alice.y = 16*1;

		//霊夢の調理画像を設定
		reimu.actionpointFlg_cooking = true;
		reimu.direction = 3;
		reimu.animation = 3;

		//霊夢をタッチした時(reimu.textFlgがtrue)、しゃべるアニメーションに変更
		if (reimu.textFlg) {
			//魔理沙のしゃべり口(ランダム)
			let marisa_rnd_speak = Math.floor(Math.random() * 20);
			if ((marisa_rnd_speak === 0) && (marisa.cookingCount2 === 0)) {
				marisa.speakCount++;
			}
			if ((marisa.speakCount > 0) && (marisa.speakCount < 4)) {
				marisa.animation = 3;
				marisa.speakCount++;
			} else {
				marisa.speakCount = 0;
				//魔理沙瞬き
				let marisa_rnd = Math.floor(Math.random() * 200);
				if ((marisa_rnd === 0) && (marisa.cookingCount2 === 0)) {
					// marisa.animation = 2;
					marisa.blinkCount++;
				}
				if ((marisa.blinkCount > 0) && (marisa.blinkCount < 4)) {
					marisa.animation = 2;
					marisa.blinkCount++;
				} //魔理沙の包丁裁きモーション
				else if (marisa.cookingCount === 90) {
					marisa.blinkCount = 0;
					marisa.animation = 1;
					if (marisa.cookingCount2 === 50) {
						marisa.cookingCount = 0;
					} else {
						marisa.cookingCount2++;
					}
				} else {
					marisa.cookingCount++;
					marisa.cookingCount2 = 0;
				}
			}
			//アリスのしゃべり口(ランダム)
			let alice_rnd_speak = Math.floor(Math.random() * 20);
			if ((alice_rnd_speak === 0) && (alice.cookingCount2 === 0)) {
				alice.speakCount++;
			}
			if ((alice.speakCount > 0) && (alice.speakCount < 4)) {
				alice.animation = 3;
				alice.speakCount++;
			} else {
				alice.speakCount = 0;
				//アリス瞬き
				let alice_rnd = Math.floor(Math.random() * 200);
				if ((alice_rnd === 0) && (alice.cookingCount2 === 0)) {
					// alice.animation = 2;
					alice.blinkCount++;
				}
				if ((alice.blinkCount > 0) && (alice.blinkCount < 4)) {
					alice.animation = 2;
					alice.blinkCount++;
				} //アリスの包丁裁きモーション
				else if (alice.cookingCount === 5) {
					alice.blinkCount = 0;
					alice.animation = 1;
					if (alice.cookingCount2 === 5) {
						alice.cookingCount = 0;
					} else {
						alice.cookingCount2++;
					}
				} else {
					alice.cookingCount++;
					alice.cookingCount2 = 0;
				}
			}
			//霊夢のしゃべり口(ランダム)
			let reimu_rnd_speak = Math.floor(Math.random() * 20);
			if ((reimu_rnd_speak === 0) && (reimu.cookingCount2 === 0)) {
				reimu.speakCount++;
			}
			if ((reimu.speakCount > 0) && (reimu.speakCount < 4)) {
				reimu.animation = 6;
				reimu.speakCount++;
			} else {
				reimu.speakCount = 0;
				//霊夢瞬き
				let reimu_rnd = Math.floor(Math.random() * 200);
				if ((reimu_rnd === 0) && (reimu.cookingCount2 === 0)) {
					// reimu.animation = 5;
					reimu.blinkCount++;
				}
				if ((reimu.blinkCount > 0) && (reimu.blinkCount < 4)) {
					reimu.animation = 5;
					reimu.blinkCount++;
				} //霊夢の包丁裁きモーション
				else if (reimu.cookingCount === 10) {
					reimu.blinkCount = 0;
					reimu.animation = 4;
					if (reimu.cookingCount2 === 10) {
						reimu.cookingCount = 0;
					} else {
						reimu.cookingCount2++;
					}
				} else {
					reimu.cookingCount++;
					reimu.cookingCount2 = 0;
				}
			}
		} else {
			//魔理沙瞬き
			let marisa_rnd = Math.floor(Math.random() * 200);
			if ((marisa_rnd === 0) && (marisa.cookingCount2 === 0)) {
				// marisa.animation = 2;
				marisa.blinkCount++;
			}
			if ((marisa.blinkCount > 0) && (marisa.blinkCount < 4)) {
				marisa.animation = 2;
				marisa.blinkCount++;
			} //魔理沙の包丁裁きモーション
			else if (marisa.cookingCount === 90) {
				marisa.blinkCount = 0;
				marisa.animation = 1;
				if (marisa.cookingCount2 === 50) {
					marisa.cookingCount = 0;
				} else {
					marisa.cookingCount2++;
				}
			} else {
				marisa.cookingCount++;
				marisa.cookingCount2 = 0;
			}

			//アリス瞬き
			let alice_rnd = Math.floor(Math.random() * 200);
			if ((alice_rnd === 0) && (alice.cookingCount2 === 0)) {
				// alice.animation = 2;
				alice.blinkCount++;
			}
			if ((alice.blinkCount > 0) && (alice.blinkCount < 4)) {
				alice.animation = 2;
				alice.blinkCount++;
			} //アリスの包丁裁きモーション
			else if (alice.cookingCount === 5) {
				alice.blinkCount = 0;
				alice.animation = 1;
				if (alice.cookingCount2 === 5) {
					alice.cookingCount = 0;
				} else {
					alice.cookingCount2++;
				}
			} else {
				alice.cookingCount++;
				alice.cookingCount2 = 0;
			}

			//霊夢瞬き
			let reimu_rnd = Math.floor(Math.random() * 200);
			if ((reimu_rnd === 0) && (reimu.cookingCount2 === 0)) {
				// reimu.animation = 5;
				reimu.blinkCount++;
			}
			if ((reimu.blinkCount > 0) && (reimu.blinkCount < 4)) {
				reimu.animation = 5;
				reimu.blinkCount++;
			} //霊夢の包丁裁きモーション
			else if (reimu.cookingCount === 10) {
				reimu.blinkCount = 0;
				reimu.animation = 4;
				if (reimu.cookingCount2 === 10) {
					reimu.cookingCount = 0;
				} else {
					reimu.cookingCount2++;
				}
			} else {
				reimu.cookingCount++;
				reimu.cookingCount2 = 0;
			}
		}

		//魔理沙画像を表示
		ctx.drawImage(marisa.img,
			marisa.size_width * marisa.animation,
			marisa.size_height * marisa.direction,
			marisa.size_width,
			marisa.size_height,
			marisa.x,
			marisa.y,
			marisa.size_width,
			marisa.size_height
		);

		//アリス画像を表示
		ctx.drawImage(alice.img,
			alice.size_width * alice.animation,
			alice.size_height * alice.direction,
			alice.size_width,
			alice.size_height,
			alice.x,
			alice.y,
			alice.size_width,
			alice.size_height
		);

	} else {
		//クッキングボード非表示(false)
		cookingboard.flg = false;
		cookingboard.flgCount = 0;
		if (reimu.actionpointFlg_cooking && (!pityun_01.flg)) {
			//敵の再表示
			enemy_01.flg = true;
		}
		reimu.actionpointFlg_cooking = false;
		reimu.cookingCount = 0;
		reimu.cookingCount2 = 0;
		alice.cookingCount = 0;
		alice.cookingCount2 = 0;
		marisa.cookingCount = 0;
		marisa.cookingCount2 = 0;
	}

	//actionpoint(食事)に移動した時、食事モード実行
	if ((reimu.x === 896 && reimu.y === 256) || (reimu.x === 864 && reimu.y === 240)) {
		sendaimiko.x = 32*32;
		sendaimiko.y = 16*16;
		//先代巫女のポジション
		sendaimiko.pos_x = sendaimiko.x + 32*1;
		sendaimiko.pos_y = sendaimiko.y + 16*7;
		sendaimiko.direction = 0;
		// 先代巫女が食事中フラグ
		sendaimiko.eatFlg = true;
		//sendaimiko.textFlgがtrueの時、しゃべるアニメーションに変更
		if (sendaimiko.textFlg) {
			sendaimiko.animation = 0;
			//先代巫女のしゃべり口(ランダム)
			let rnd_speak = Math.floor(Math.random() * 20);
			if (rnd_speak === 0) {
				sendaimiko.speakCount++;
			}
			if ((sendaimiko.speakCount > 0) && (sendaimiko.speakCount < 4)) {
				sendaimiko.animation = 6;
				sendaimiko.speakCount++;
			} else {
				sendaimiko.speakCount = 0;
				//先代巫女の瞬き(ランダム)
				let rnd_mabataki = Math.floor(Math.random() * 200);
				if ((rnd_mabataki === 0) && (sendaimiko.blinkCount === 0)) {
					// sendaimiko.animation = 5;
					sendaimiko.blinkCount++;
				}
				if ((sendaimiko.blinkCount > 0) && (sendaimiko.blinkCount < 4)) {
					sendaimiko.animation = 5;
					sendaimiko.blinkCount++;
				} else {
					sendaimiko.blinkCount = 0;
				}
			}
		} else {
			//先代巫女の咀嚼モーション
			let sendaimiko_rnd = Math.floor(Math.random() * 200);
			if ((sendaimiko_rnd === 0) && (sendaimiko.eatCount4 === 40)) {
				//先代巫女瞬き
				// sendaimiko.animation = 5;
				sendaimiko.blinkCount++;
			}
			if ((sendaimiko.blinkCount > 0) && (sendaimiko.blinkCount < 4) && (sendaimiko.eatCount4 === 40)) {
				sendaimiko.animation = 5;
				sendaimiko.blinkCount++;
			} else if (sendaimiko.eatCount === 40) {
				sendaimiko.blinkCount = 0;
				sendaimiko.animation = 1;
				if (sendaimiko.eatCount2 === 40) {
					sendaimiko.animation = 2;
					if (sendaimiko.eatCount3 === 40) {
						sendaimiko.animation = 3;
						if (sendaimiko.eatCount4 === 40) {
							sendaimiko.animation = 4;
							if (sendaimiko.eatCount5 === 40) {
								if (sendaimiko.eatCount6 === 5) {
									sendaimiko.eatCount = 0;
									sendaimiko.eatCount2 = 0;
									sendaimiko.eatCount3 = 0;
									sendaimiko.eatCount4 = 0;
									sendaimiko.eatCount5 = 0;
									sendaimiko.eatCount6 = 0;
								} else {
									sendaimiko.eatCount6++;
								}
								sendaimiko.eatCount4 = 0;
								sendaimiko.eatCount5 = 0;
							} else {
								sendaimiko.eatCount5++;
							}
						} else {
							sendaimiko.eatCount4++;
						}
					} else {
						sendaimiko.eatCount3++;
					}
				} else {
					sendaimiko.eatCount2++;
				}
			} else {
				sendaimiko.animation = 0;
				sendaimiko.eatCount++;
			}
		}

		//先代巫女画像を表示
		ctx.drawImage(sendaimiko.img,
			sendaimiko.size_width * sendaimiko.animation,
			sendaimiko.size_height * sendaimiko.direction,
			sendaimiko.size_width,
			sendaimiko.size_height,
			sendaimiko.x,
			sendaimiko.y,
			sendaimiko.size_width,
			sendaimiko.size_height
		);

		//霊夢位置強制
		reimu.x = 896;
		reimu.y = 256;
		reimu.pos_x = reimu.x + 32*1;
		reimu.pos_y = reimu.y + 16*7;

		//敵の位置を場外に設定
		enemy_01.flg = false;
		//攻撃ボタンの発射を停止
		kougekibtn.flg = false;

		//霊夢画像を食事モードに設定
		reimu.direction = 1;

		//霊夢をタッチした時(reimu.textFlgがtrue)、しゃべるアニメーションに変更
		if (reimu.textFlg) {
			reimu.animation = 10;
			//霊夢のしゃべり口(ランダム)
			let rnd_speak = Math.floor(Math.random() * 20);
			if (rnd_speak === 0) {
				reimu.speakCount++;
			}
			if ((reimu.speakCount > 0) && (reimu.speakCount < 4)) {
				reimu.animation = 16;
				reimu.speakCount++;
			} else {
				reimu.speakCount = 0;
				//霊夢の瞬き(ランダム)
				let rnd_mabataki = Math.floor(Math.random() * 200);
				if ((rnd_mabataki === 0) && (reimu.blinkCount === 0)) {
					// reimu.animation = 15;
					reimu.blinkCount++;
				}
				if ((reimu.blinkCount > 0) && (reimu.blinkCount < 4)) {
					reimu.animation = 15;
					reimu.blinkCount++;
				} else {
					reimu.blinkCount = 0;
				}
			}
		} else {
			//霊夢の咀嚼モーション
			let rnd_mabataki = Math.floor(Math.random() * 200);
			if ((rnd_mabataki === 0) && (reimu.eatCount4 === 30)) {
				//霊夢瞬き
				// reimu.animation = 15;
				reimu.blinkCount++;
			}
			if ((reimu.blinkCount > 0) && (reimu.blinkCount < 4) && (reimu.eatCount4 === 30)) {
				reimu.animation = 15;
				reimu.blinkCount++;
			} else if (reimu.eatCount === 30) {
				reimu.blinkCount = 0;
				reimu.animation = 11;
				if (reimu.eatCount2 === 30) {
					reimu.animation = 12;
					if (reimu.eatCount3 === 30) {
						reimu.animation = 13;
						if (reimu.eatCount4 === 30) {
							reimu.animation = 14;
							if (reimu.eatCount5 === 30) {
								if (reimu.eatCount6 === 5) {
									reimu.eatCount = 0;
									reimu.eatCount2 = 0;
									reimu.eatCount3 = 0;
									reimu.eatCount4 = 0;
									reimu.eatCount5 = 0;
									reimu.eatCount6 = 0;
								} else {
									reimu.eatCount6++;
								}
								reimu.eatCount4 = 0;
								reimu.eatCount5 = 0;
							} else {
								reimu.eatCount5++;
							}
						} else {
							reimu.eatCount4++;
						}
					} else {
						reimu.eatCount3++;
					}
				} else {
					reimu.eatCount2++;
				}
			} else {
				reimu.animation = 10;
				reimu.eatCount++;
			}
		}

		//霊夢食事モード時、食品画像を表示
		reimu.actionpointFlg_eat = true;

		if (reimu.eat_HpRecoveryCount === 30) {
			if (reimu.hp < reimu.max_hp) {
				reimu.hp += 1;
				if (reimu.hp >= reimu.max_hp) {
					// console.log(`HPがMAXHP以上の時更新`);
					reimu.hp = reimu.max_hp;
				}
				//霊夢のステータスを更新する
				reimu_hpUpdate();
			}
			reimu.eat_HpRecoveryCount = 0;
		} else {
			reimu.eat_HpRecoveryCount++;
		}
	} else {
		if (reimu.actionpointFlg_eat && (!pityun_01.flg)) {
			//敵の再表示
			enemy_01.flg = true;
		}
		//霊夢食事モードのフィールドを外れた時、食品画像を非表示
		reimu.actionpointFlg_eat = false;
		reimu.eat_HpRecoveryCount = 0;
		reimu.eatCount = 0;
		reimu.eatCount2 = 0;
		reimu.eatCount3 = 0;
		reimu.eatCount4 = 0;
		reimu.eatCount5 = 0;
		reimu.eatCount6 = 0;
		// 先代巫女が食事中フラグ終了
		sendaimiko.eatFlg = false;
		sendaimiko.eatCount = 0;
		sendaimiko.eatCount2 = 0;
		sendaimiko.eatCount3 = 0;
		sendaimiko.eatCount4 = 0;
		sendaimiko.eatCount5 = 0;
		sendaimiko.eatCount6 = 0;
	}

	//actionpoint(寝室)に移動した時、スリープモード実行
	if (reimu.x === 704 && reimu.y === 224) {

		//先代巫女敷布団表示
		ctx.drawImage(sleep_shikibuton_sendaimiko, (32*22), (16*11));

		//先代巫女の画像を‐45度傾ける
		sendaimiko.x = 32*22;
		sendaimiko.y = 16*13;
		//先代巫女のポジション
		sendaimiko.pos_x = sendaimiko.x + 32*1;
		sendaimiko.pos_y = sendaimiko.y + 16*7;
		sendaimiko.direction = 1;
		sendaimiko.animation = 0;
		// 先代巫女睡眠中フラグ
		sendaimiko.sleepFlg = true;
		ctx.save();
		ctx.translate( 704, 208);
		ctx.rotate( -45 * Math.PI / 180);
		ctx.translate( -1*704, -1*208);
		//先代巫女画像を表示
		ctx.drawImage(sendaimiko.img,
			sendaimiko.size_width * sendaimiko.animation,
			sendaimiko.size_height * sendaimiko.direction,
			sendaimiko.size_width,
			sendaimiko.size_height,
			sendaimiko.x,
			sendaimiko.y,
			sendaimiko.size_width,
			sendaimiko.size_height
		);
		ctx.restore();

		//先代巫女の布団のアニメーショ処理
			if (sleep_huton_sendaimiko.count1 === 70) {
				sleep_huton_sendaimiko.animation = 1;
				if (sleep_huton_sendaimiko.count2 === 70) {
					sleep_huton_sendaimiko.animation = 2;
					if (sleep_huton_sendaimiko.count3 === 70) {
						sleep_huton_sendaimiko.animation = 1;
						if (sleep_huton_sendaimiko.count4 === 70) {
							sleep_huton_sendaimiko.animation = 0;
							sleep_huton_sendaimiko.count1 = 0;
							sleep_huton_sendaimiko.count2 = 0;
							sleep_huton_sendaimiko.count3 = 0;
							sleep_huton_sendaimiko.count4 = 0;
						} else {
							sleep_huton_sendaimiko.count4++;
						}
					} else {
						sleep_huton_sendaimiko.count3++;
					}
				} else {
					sleep_huton_sendaimiko.count2++;
				}
			} else {
				sleep_huton_sendaimiko.count1++;
			}

		//先代巫女の布団表示
		ctx.drawImage(sleep_huton_sendaimiko.img,
			sleep_huton_sendaimiko.size_width * sleep_huton_sendaimiko.animation,
			sleep_huton_sendaimiko.size_height * sleep_huton_sendaimiko.direction,
			sleep_huton_sendaimiko.size_width,
			sleep_huton_sendaimiko.size_height,
			sleep_huton_sendaimiko.x,
			sleep_huton_sendaimiko.y,
			sleep_huton_sendaimiko.size_width,
			sleep_huton_sendaimiko.size_height
		);

		//霊夢テキストのタッチ範囲を設定(スリープモード時)
		reimu.text_actionRange_start_x = 32 * 19;
		reimu.text_actionRange_end_x = 32 * 22;
		reimu.text_actionRange_start_y = 16 * 13;
		reimu.text_actionRange_end_y = 16 * 18;

		//敵の位置を場外に設定
		enemy_01.flg = false;
		//攻撃ボタンの発射を停止
		kougekibtn.flg = false;

		if (reimu.sleep_HpRecoveryCount === 30) {
			if (reimu.hp < reimu.max_hp) {
				reimu.hp += 5;
				if (reimu.hp >= reimu.max_hp) {
					// console.log(`HPがMAXHP以上の時更新`);
					reimu.hp = reimu.max_hp;
				}
				//霊夢のステータスを更新する
				reimu_hpUpdate();
			}
			reimu.sleep_HpRecoveryCount = 0;
		} else {
			reimu.sleep_HpRecoveryCount++;
		}

		//霊夢敷布団表示
		ctx.drawImage(sleep_shikibuton, (32*18), (16*15));

		//霊夢の画像を‐45度傾ける
		reimu.actionpointFlg_sleep = true;
		reimu.direction = 1;
		reimu.animation = 3;
		ctx.save();
		ctx.translate( 576, 256);
		ctx.rotate( -45 * Math.PI / 180);
		ctx.translate( -1*576, -1*256);

		//霊夢画像を表示
		ctx.drawImage(reimu.img,
			reimu.size_width * reimu.animation,
			reimu.size_height * reimu.direction,
			reimu.size_width,
			reimu.size_height,
			reimu.sleep_x,
			reimu.sleep_y,
			reimu.size_width,
			reimu.size_height
		);
		ctx.restore();

		//霊夢の布団のアニメーショ処理
		if (sleep_huton.count1 === 60) {
			sleep_huton.animation = 1;
			if (sleep_huton.count2 === 60) {
				sleep_huton.animation = 2;
				if (sleep_huton.count3 === 60) {
					sleep_huton.animation = 1;
					if (sleep_huton.count4 === 60) {
						sleep_huton.animation = 0;
						sleep_huton.count1 = 0;
						sleep_huton.count2 = 0;
						sleep_huton.count3 = 0;
						sleep_huton.count4 = 0;
					} else {
						sleep_huton.count4++;
					}
				} else {
					sleep_huton.count3++;
				}
			} else {
				sleep_huton.count2++;
			}
		} else {
			sleep_huton.count1++;
		}

		//霊夢の布団表示
		ctx.drawImage(sleep_huton.img,
			sleep_huton.size_width * sleep_huton.animation,
			sleep_huton.size_height * sleep_huton.direction,
			sleep_huton.size_width,
			sleep_huton.size_height,
			sleep_huton.x,
			sleep_huton.y,
			sleep_huton.size_width,
			sleep_huton.size_height
		);
	} else {

		//霊夢テキストのタッチ範囲を設定(通常時)
		reimu.text_actionRange_start_x = reimu.x;
		reimu.text_actionRange_end_x = reimu.x + reimu.size_width;
		reimu.text_actionRange_start_y = reimu.y;
		reimu.text_actionRange_end_y = reimu.y + reimu.size_height;

		if (reimu.actionpointFlg_sleep && (!pityun_01.flg)) {
			//敵の再表示
			enemy_01.flg = true;
		}
		reimu.actionpointFlg_sleep = false;
		reimu.sleep_HpRecoveryCount = 0;
		// 先代巫女睡眠中フラグ終了
		sendaimiko.sleepFlg = false;
		sleep_huton_sendaimiko.count1 = 0;
		sleep_huton_sendaimiko.count2 = 0;
		sleep_huton_sendaimiko.count3 = 0;
		sleep_huton_sendaimiko.count4 = 0;
		sleep_huton_sendaimiko.animation = 0;
		sleep_huton.count1 = 0;
		sleep_huton.count2 = 0;
		sleep_huton.count3 = 0;
		sleep_huton.count4 = 0;
		sleep_huton.animation = 0;
	}

	//actionpoint(縁側)に移動した時、休憩モーション実行
	if ((reimu.x === 864 && reimu.y ===432) ||
		(reimu.x === 896 && reimu.y ===416)) {

		//敵の位置を場外に設定
		enemy_01.flg = false;
		//攻撃ボタンの発射を停止
		kougekibtn.flg = false;

		//魔理沙の魔法帽子画像表示
		ctx.drawImage(marisa_magic_hat, 32*24, 16*26);

		//魔理沙の位置
		marisa.x = 32*25;
		marisa.y = 16*25;
		//魔理沙の向き
		marisa.direction = 0;

		//魔理沙のお茶飲みアニメーション
		if (marisa.toggleForactionpointAnimation === 75) {
			marisa.animation ^= 1;
			marisa.toggleForactionpointAnimation = 0;
		} else {
			marisa.toggleForactionpointAnimation++;
		}

		//魔理沙画像を表示
		ctx.drawImage(marisa.img,
			marisa.size_width * marisa.animation,
			marisa.size_height * marisa.direction,
			marisa.size_width,
			marisa.size_height,
			marisa.x,
			marisa.y,
			marisa.size_width,
			marisa.size_height
		);

		//急須画像表示
		ctx.drawImage(kyusu, 32*26, 16*31);

		//霊夢位置強制
		reimu.x = 32*27;
		reimu.y = 16*27;
		reimu.pos_x = reimu.x + 32*1;
		reimu.pos_y = reimu.y + 16*7;

		//霊夢のお茶飲みアニメーション
		reimu.direction = 2;
		if (reimu.beak_toggleForactionpointAnimation === 90) {
			reimu.animation = 4;
			if (reimu.beak_toggleForactionpointAnimation2 === 90) {
				reimu.beak_toggleForactionpointAnimation = 0;
			} else {
				reimu.beak_toggleForactionpointAnimation2++;
			}
		} else {
			reimu.animation = 3;
			reimu.beak_toggleForactionpointAnimation++;
			reimu.beak_toggleForactionpointAnimation2 = 0;
		}

		//霊夢テキストのタッチ範囲を設定(休憩モード時)
		reimu.text_actionRange_start_x = 32 * 28;
		reimu.text_actionRange_end_x = 32 * 31;
		reimu.text_actionRange_start_y = 16 * 27;
		reimu.text_actionRange_end_y = 16 * 35;

		//霊夢休憩モード時、休憩フラグをtrueにする
		reimu.actionpointFlg_break = true;

		if (reimu.break_HpRecoveryCount === 30) {
			if (reimu.hp < reimu.max_hp) {
				reimu.hp += 1;
				if (reimu.hp >= reimu.max_hp) {
					// console.log(`HPがMAXHP以上の時更新`);
					reimu.hp = reimu.max_hp;
				}
				//霊夢のステータスを更新する
				reimu_hpUpdate();
			}
			reimu.break_HpRecoveryCount = 0;
		} else {
			reimu.break_HpRecoveryCount++;
		}
	} else {
		if (reimu.actionpointFlg_break && (!pityun_01.flg)) {
			//敵の再表示
			enemy_01.flg = true;
		}
		//霊夢休憩モードのフィールドを外れた時、休憩フラグをfalseにする
		reimu.actionpointFlg_break = false;
		reimu.break_HpRecoveryCount = 0;
	}

	//actionpoint(南庭)に移動した時、修行モーション実行
	if (reimu.x === 672 && reimu.y === 528) {

		//霊夢修行地面エフェクト画像表示
		ctx.drawImage(reimu_training_effect_background, 32*21, 16*37);
		//霊夢の攻撃ボタンによる攻撃がない特
		if (!kougekibtn.flg) {
			reimu.actionpointFlg_trainingEffect = true;

			if (reimu.direction === 0 || reimu.direction === 2) reimu.direction = 0;
			else if (reimu.direction === 1 || reimu.direction === 3) reimu.direction = 1;
			//0と1を交互に取得する
			if (reimu.actionpointCount === 30) {
				reimu.toggleForactionpointAnimation ^= 1;
				reimu.actionpointCount = 0;
			} else {
				reimu.actionpointCount++;
			}
			if (reimu.toggleForactionpointAnimation === 0) reimu.animation = 6;
			else reimu.animation = 5;
		}
	} else {
		//霊夢修行地面エフェクト画像非表示
		reimu.actionpointFlg_trainingEffect = false;
	}

	// console.log(`reimu.reimu_enemy01_x : ${reimu.reimu_enemy01_x}`);
	// console.log(`enemy_01.x : ${enemy_01.x}`);
	// console.log(`reimu.reimu_enemy01_y : ${reimu.reimu_enemy01_y}`);
	// console.log(`enemy_01.y : ${enemy_01.y}`);

	if (enemy_01.flg) {
		// console.log("敵表示");
		if (enemy_01.actionpointCount === 30) {
			enemy_01.toggleForAnimation ^= 1;
			enemy_01.actionpointCount = 0;
		} else enemy_01.actionpointCount++;
		if (enemy_01.toggleForAnimation === 0) enemy_01.animation = 0;
		else enemy_01.animation = 1;

		//敵01画像を表示
		ctx.drawImage(enemy_01.img,
			enemy_01.size_width * enemy_01.animation,
			enemy_01.size_height * enemy_01.direction,
			enemy_01.size_width,
			enemy_01.size_height,
			enemy_01.x,
			enemy_01.y,
			enemy_01.size_width,
			enemy_01.size_height
		);

		//敵01の移動処理
		if (enemy_01.move === 0) {
			if (enemy_01.count === 60) {
				reimu.reimu_enemy01_x = reimu.x + 32;
				reimu.reimu_enemy01_y = reimu.y + (16*3);
				// 敵01ポジション
				enemy_01.pos_x = enemy_01.x + 32*0;
				enemy_01.pos_y = enemy_01.y + 16*4;

				// let map_hakureijinjya_enemy01_x = enemy_01.x/32;
				// let map_hakureijinjya_enemy01_y = enemy_01.y/16;
				enemy_01.map_hakureijinjya_enemy01_x = enemy_01.pos_x/32;
				enemy_01.map_hakureijinjya_enemy01_y = enemy_01.pos_y/16;

				enemy_01.before_x = enemy_01.pos_x/32;
				enemy_01.before_y = enemy_01.pos_y/16;

				// // console.log(`enemy_01.move : ${enemy_01.move}`);
				// //霊夢より敵の位置Xが大きい時
				// if (enemy_01.x >= reimu.reimu_enemy01_x) {
				// // if (enemy_01.x > reimu.x) {
				// 	//霊夢より敵の位置Yの位置が同じまたは大きい時(left)
				// 	if (enemy_01.y >= reimu.reimu_enemy01_y) {
				// 		enemy_01.map_hakureijinjya_enemy01_x--;
				// 		enemy_01.map_hakureijinjya_enemy01_y--;
				// 		enemy_01.houkou = 'left';
				// 		if (map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0) {
				// 			// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
				// 			enemy_01.move = 32;
				// 		}
				// 	} //霊夢より敵の位置Yの位置が同じまたは小さい時(down)
				// 	else if (enemy_01.y <= reimu.reimu_enemy01_y) {
				// 	// else if (enemy_01.y < reimu.y) {
				// 		enemy_01.map_hakureijinjya_enemy01_x--;
				// 		enemy_01.map_hakureijinjya_enemy01_y++;
				// 		enemy_01.houkou = 'down';
				// 		if (map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0) {
				// 			// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
				// 			enemy_01.move = 32;
				// 		}
				// 	}
				// } //霊夢より敵の位置Xの位置が同じまたは小さい時
				// else if (enemy_01.x <= reimu.reimu_enemy01_x) {
				// // else if (enemy_01.x < reimu.x) {
				// 	//霊夢より敵の位置Yの位置が同じまたは大きい時(up)
				// 	if (enemy_01.y >= reimu.reimu_enemy01_y) {
				// 		enemy_01.map_hakureijinjya_enemy01_x++;
				// 		enemy_01.map_hakureijinjya_enemy01_y--;
				// 		enemy_01.houkou = 'up';
				// 		if (map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0) {
				// 			// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
				// 			enemy_01.move = 32;
				// 		}
				// 	} //霊夢より敵の位置Yの位置が同じまたは小さい時(right)
				// 	else if (enemy_01.y <= reimu.reimu_enemy01_y) {
				// 	// else if (enemy_01.y < reimu.y) {
				// 		enemy_01.map_hakureijinjya_enemy01_x++;
				// 		enemy_01.map_hakureijinjya_enemy01_y++;
				// 		enemy_01.houkou = 'right';
				// 		if (map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0) {
				// 			// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
				// 			enemy_01.move = 32;
				// 		}
				// 	}
				// }

				// console.log(`enemy_01.houkouChangeFlg: ${enemy_01.houkouChangeFlg}`);
				// console.log(`enemy_01.houkouChange: ${enemy_01.houkouChange}`);

				// console.log(`enemy_01.rotateChangeCount: ${enemy_01.rotateChangeCount}`);
				// console.log(`enemy_01.rotateChange: ${enemy_01.rotateChange}`);
				if(enemy_01.rotateChangeCount > 20) {
					// 回転切り替え
					enemy_01.rotateChange ^= 1;
					enemy_01.rotateChangeCount = 0;
				} else {
					enemy_01.rotateChangeCount++;
				}

				if(enemy_01.houkouChangeFlg && (enemy_01.rotateChange === 0)) {
					//霊夢より敵の位置Xの位置が同じまたは小さい時、霊夢より敵の位置Yの位置が同じまたは大きい時(up)
					if (enemy_01.houkouChange === 4) {
						enemy_01.map_hakureijinjya_enemy01_x++;
						enemy_01.map_hakureijinjya_enemy01_y--;
						enemy_01.houkou = 'up';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							// if(enemy_01.houkouChangeFlgCount > 1) {
								if(enemy_01.houkouChangeFlgCount2 > 0) {
									enemy_01.houkouChangeFlg = false;
								}
								enemy_01.houkouChange = 3;
							// }
							enemy_01.houkouChangeFlgCount++;
							enemy_01.houkouChangeFlgCount2++;
						} else {
							enemy_01.houkouChangeFlg = true;
							enemy_01.houkouChange = 1;
							enemy_01.houkouChangeFlgCount = 0;
						}
					} //霊夢より敵の位置Xの位置が同じまたは小さい時、霊夢より敵の位置Yの位置が同じまたは小さい時(right)
					else if (enemy_01.houkouChange === 1) {
						enemy_01.map_hakureijinjya_enemy01_x++;
						enemy_01.map_hakureijinjya_enemy01_y++;
						enemy_01.houkou = 'right';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							// if(enemy_01.houkouChangeFlgCount > 1) {
								if(enemy_01.houkouChangeFlgCount2 > 0) {
									enemy_01.houkouChangeFlg = false;
								}
								enemy_01.houkouChange = 4;
							// }
							enemy_01.houkouChangeFlgCount++;
							enemy_01.houkouChangeFlgCount2
						} else {
							enemy_01.houkouChangeFlg = true;
							enemy_01.houkouChange = 2;
							enemy_01.houkouChangeFlgCount = 0;
						}
					} //霊夢より敵の位置Xが同じまたは大きい時、霊夢より敵の位置Yの位置が同じまたは小さい時(down)
					else if (enemy_01.houkouChange === 2) {
						enemy_01.map_hakureijinjya_enemy01_x--;
						enemy_01.map_hakureijinjya_enemy01_y++;
						enemy_01.houkou = 'down';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							// if(enemy_01.houkouChangeFlgCount > 1) {
								if(enemy_01.houkouChangeFlgCount2 > 0) {
									enemy_01.houkouChangeFlg = false;
								}
								enemy_01.houkouChange = 1;
							// }
							enemy_01.houkouChangeFlgCount++;
							enemy_01.houkouChangeFlgCount2++;
						} else {
							enemy_01.houkouChangeFlg = true;
							enemy_01.houkouChange = 3;
							enemy_01.houkouChangeFlgCount = 0;
						}
					} //霊夢より敵の位置Xが同じまたは大きい時、霊夢より敵の位置Yの位置が同じまたは大きい時(left)
					else if (enemy_01.houkouChange === 3) {
						enemy_01.map_hakureijinjya_enemy01_x--;
						enemy_01.map_hakureijinjya_enemy01_y--;
						enemy_01.houkou = 'left';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							// if(enemy_01.houkouChangeFlgCount > 1) {
								if(enemy_01.houkouChangeFlgCount > 0) {
									enemy_01.houkouChangeFlg = false;
								}
								enemy_01.houkouChange = 2;
							// }
							enemy_01.houkouChangeFlgCount++;
						} else {
							enemy_01.houkouChangeFlg = true;
							enemy_01.houkouChange = 4;
							enemy_01.houkouChangeFlgCount = 0;
						}
					}
				} else if(enemy_01.houkouChangeFlg && (enemy_01.rotateChange === 1)) {
										//霊夢より敵の位置Xの位置が同じまたは小さい時、霊夢より敵の位置Yの位置が同じまたは大きい時(up)
					if (enemy_01.houkouChange === 4) {
						enemy_01.map_hakureijinjya_enemy01_x++;
						enemy_01.map_hakureijinjya_enemy01_y--;
						enemy_01.houkou = 'up';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							// if(enemy_01.houkouChangeFlgCount > 1) {
								if(enemy_01.houkouChangeFlgCount2 > 0) {
									enemy_01.houkouChangeFlg = false;
								}
								enemy_01.houkouChange = 1;
							// }
							enemy_01.houkouChangeFlgCount++;
							enemy_01.houkouChangeFlgCount2++;
						} else {
							enemy_01.houkouChangeFlg = true;
							enemy_01.houkouChange = 3;
							enemy_01.houkouChangeFlgCount = 0;
						}
					} //霊夢より敵の位置Xの位置が同じまたは小さい時、霊夢より敵の位置Yの位置が同じまたは小さい時(right)
					else if (enemy_01.houkouChange === 1) {
						enemy_01.map_hakureijinjya_enemy01_x++;
						enemy_01.map_hakureijinjya_enemy01_y++;
						enemy_01.houkou = 'right';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							// if(enemy_01.houkouChangeFlgCount > 1) {
								if(enemy_01.houkouChangeFlgCount2 > 0) {
									enemy_01.houkouChangeFlg = false;
								}
								enemy_01.houkouChange = 2;
							// }
							enemy_01.houkouChangeFlgCount++;
							enemy_01.houkouChangeFlgCount2
						} else {
							enemy_01.houkouChangeFlg = true;
							enemy_01.houkouChange = 4;
							enemy_01.houkouChangeFlgCount = 0;
						}
					} //霊夢より敵の位置Xが同じまたは大きい時、霊夢より敵の位置Yの位置が同じまたは小さい時(down)
					else if (enemy_01.houkouChange === 2) {
						enemy_01.map_hakureijinjya_enemy01_x--;
						enemy_01.map_hakureijinjya_enemy01_y++;
						enemy_01.houkou = 'down';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							// if(enemy_01.houkouChangeFlgCount > 1) {
								if(enemy_01.houkouChangeFlgCount2 > 0) {
									enemy_01.houkouChangeFlg = false;
								}
								enemy_01.houkouChange = 3;
							// }
							enemy_01.houkouChangeFlgCount++;
							enemy_01.houkouChangeFlgCount2++;
						} else {
							enemy_01.houkouChangeFlg = true;
							enemy_01.houkouChange = 1;
							enemy_01.houkouChangeFlgCount = 0;
						}
					} //霊夢より敵の位置Xが同じまたは大きい時、霊夢より敵の位置Yの位置が同じまたは大きい時(left)
					else if (enemy_01.houkouChange === 3) {
						enemy_01.map_hakureijinjya_enemy01_x--;
						enemy_01.map_hakureijinjya_enemy01_y--;
						enemy_01.houkou = 'left';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							// if(enemy_01.houkouChangeFlgCount > 1) {
								if(enemy_01.houkouChangeFlgCount > 0) {
									enemy_01.houkouChangeFlg = false;
								}
								enemy_01.houkouChange = 4;
							// }
							enemy_01.houkouChangeFlgCount++;
						} else {
							enemy_01.houkouChangeFlg = true;
							enemy_01.houkouChange = 2;
							enemy_01.houkouChangeFlgCount = 0;
						}
					}
				} else {
					//霊夢より敵の位置Xの位置が小さい時、霊夢より敵の位置Yの位置が大きい時(up)
					if (enemy_01.x < reimu.reimu_enemy01_x && enemy_01.y > reimu.reimu_enemy01_y) {
						enemy_01.map_hakureijinjya_enemy01_x++;
						enemy_01.map_hakureijinjya_enemy01_y--;
						enemy_01.houkou = 'up';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							enemy_01.houkouChangeFlg = false;
						} else {
							enemy_01.houkouChangeFlg = true;
							if(enemy_01.rotateChange === 0) {
								enemy_01.houkouChange = 1;
							} else {
								enemy_01.houkouChange = 3;
							}
						}
						enemy_01.houkouChangeFlgCount = 0;
						enemy_01.houkouChangeFlgCount2 = 0;
					} //霊夢より敵の位置Xの位置が小さい時、霊夢より敵の位置Yの位置が同じまたは小さい時(right)
					else if (enemy_01.x < reimu.reimu_enemy01_x && enemy_01.y <= reimu.reimu_enemy01_y) {
						enemy_01.map_hakureijinjya_enemy01_x++;
						enemy_01.map_hakureijinjya_enemy01_y++;
						enemy_01.houkou = 'right';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							enemy_01.houkouChangeFlg = false;
						} else {
							enemy_01.houkouChangeFlg = true;
							if(enemy_01.rotateChange === 0) {
								enemy_01.houkouChange = 2;
							} else {
								enemy_01.houkouChange = 4;
							}

						}
						enemy_01.houkouChangeFlgCount = 0;
						enemy_01.houkouChangeFlgCount2 = 0;
					} //霊夢より敵の位置Xが同じまたは大きい時、霊夢より敵の位置Yの位置が小さい時(down)
					else if (enemy_01.x >= reimu.reimu_enemy01_x && enemy_01.y < reimu.reimu_enemy01_y) {
						enemy_01.map_hakureijinjya_enemy01_x--;
						enemy_01.map_hakureijinjya_enemy01_y++;
						enemy_01.houkou = 'down';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							enemy_01.houkouChangeFlg = false;
						} else {
							enemy_01.houkouChangeFlg = true;
							if(enemy_01.rotateChange === 0) {
								enemy_01.houkouChange = 3;
							} else {
								enemy_01.houkouChange = 1;
							}

						}
						enemy_01.houkouChangeFlgCount = 0;
						enemy_01.houkouChangeFlgCount2 = 0;
					} //霊夢より敵の位置Xが同じまたは大きい時、霊夢より敵の位置Yの位置が同じまたは大きい時(left)
					else if (enemy_01.x >= reimu.reimu_enemy01_x && enemy_01.y >= reimu.reimu_enemy01_y) {
						enemy_01.map_hakureijinjya_enemy01_x--;
						enemy_01.map_hakureijinjya_enemy01_y--;
						enemy_01.houkou = 'left';
						if ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 4 ||
							map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 5) && (map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 2)) {
							// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
							enemy_01.move = 32;
							enemy_01.houkouChangeFlg = false;
						} else {
							enemy_01.houkouChangeFlg = true;
							if(enemy_01.rotateChange === 0) {
								enemy_01.houkouChange = 4;
							} else {
								enemy_01.houkouChange = 2;
							}

						}
						enemy_01.houkouChangeFlgCount = 0;
						enemy_01.houkouChangeFlgCount2 = 0;
					}
				}

				// console.log(`map_kougekiyou[map_hakureijinjya_enemy01_y][map_hakureijinjya_enemy01_x]: ${map_kougekiyou[map_hakureijinjya_enemy01_y][map_hakureijinjya_enemy01_x]}`);
				// if ((map_hakureijinjya_enemy01_y === 23) && (map_hakureijinjya_enemy01_x === 33)) {
				// 	console.log("敵座標、x=33,y=23");
				// }

				// 敵の移動可否の判定
				// if (map_kougekiyou[map_hakureijinjya_enemy01_y][map_hakureijinjya_enemy01_x] === 0) {
				// console.log(`enemy_01.map_hakureijinjya_enemy01_x: ${enemy_01.map_hakureijinjya_enemy01_x}`);
				// console.log(`enemy_01.map_hakureijinjya_enemy01_y: ${enemy_01.map_hakureijinjya_enemy01_y}`);

				// if (map[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0) {
				// 	// console.log(`map_hakureijinjya_enemy01_y : ${map_hakureijinjya_enemy01_y} map_hakureijinjya_enemy01_x : ${map_hakureijinjya_enemy01_x}`);
				// 	enemy_01.move = 32;
				// }

				enemy_01.count = 0;
			}
			enemy_01.count++;
		}

		// console.log(`enemy_01.move: ${enemy_01.move}`);
		if (enemy_01.move > 0) {
			// console.log(`enemy_01.move : ${enemy_01.move}`);
			//霊夢より敵の位置Xが大きい時
			//霊夢より敵の位置Yの位置が大きい時(left)
			if (enemy_01.houkou === 'left') {
				enemy_01.x -= 4;
				enemy_01.y -= 2;
				enemy_01.move -= 4;
			} //霊夢より敵の位置Yの位置が小さい時(down)
			else if (enemy_01.houkou === 'down') {
				enemy_01.x -= 4;
				enemy_01.y += 2;
				enemy_01.move -= 4;
			}
			//霊夢より敵の位置Xの位置が小さい時
			//霊夢より敵の位置Yの位置が大きい時(up)
			else if (enemy_01.houkou === 'up') {
				enemy_01.x += 4;
				enemy_01.y -= 2;
				enemy_01.move -= 4;
			} //霊夢より敵の位置Yの位置が小さい時(right)
			else if (enemy_01.houkou === 'right') {
				enemy_01.x += 4;
				enemy_01.y += 2;
				enemy_01.move -= 4;
			}
			// 敵ポジション
			enemy_01.pos_x = enemy_01.x + 32*0;
			enemy_01.pos_y = enemy_01.y + 16*4;
		}
	}

	//陰陽玉画像を表示(※寝室のスリープモード時または居間の食事モード時、縁側の休憩時、料理時は、非表示)
	// ctx.drawImage(onmyoudama.img, 0, 0);
	if ((!reimu.actionpointFlg_sleep) && (!reimu.actionpointFlg_eat) && (!reimu.actionpointFlg_break) && (!reimu.actionpointFlg_cooking)) {

		//陰陽玉画像を表示
		ctx.drawImage(onmyoudama.img,
			onmyoudama.size_width * onmyoudama.animation,
			onmyoudama.size_height * onmyoudama.direction,
			onmyoudama.size_width,
			onmyoudama.size_height,
			onmyoudama.x,
			onmyoudama.y,
			onmyoudama.size_width,
			onmyoudama.size_height
		);

		//陰陽玉2画像を表示
		// ctx.drawImage(onmyoudama.img, 0, 0);
		ctx.drawImage(onmyoudama2.img,
			onmyoudama2.size_width * onmyoudama2.animation,
			onmyoudama2.size_height * onmyoudama2.direction,
			onmyoudama2.size_width,
			onmyoudama2.size_height,
			onmyoudama2.x,
			onmyoudama2.y,
			onmyoudama2.size_width,
			onmyoudama2.size_height
		);
	}

	// パソコン業務する先代巫女(※睡眠と食事をしていない時)
	if((sendaimiko.eatFlg === false) && (sendaimiko.sleepFlg === false)) {
		// 先代の位置調整
		sendaimiko.x = 32*32;
		sendaimiko.y = 16*16;
		//先代巫女のポジション
		sendaimiko.pos_x = sendaimiko.x + 32*1;
		sendaimiko.pos_y = sendaimiko.y + 16*7;
		sendaimiko.direction = 0;
		// 先代巫女のPC操作制御
		if (sendaimiko.pcAnimationCount <= 10) {
			sendaimiko.animation = 7;
			sendaimiko_hand.animation = 0;
			// console.log(`sendaimiko_hand.animation: ${sendaimiko_hand.animation}`);
			sendaimiko.pcAnimationCount++;
			sendaimiko.pcAnimationCount2 = 0;
		} else {
			sendaimiko.animation = 8;
			sendaimiko_hand.animation = 1;
			// console.log(`sendaimiko_hand.animation: ${sendaimiko_hand.animation}`);
			sendaimiko.pcAnimationCount2++;
			if (sendaimiko.pcAnimationCount2 >= 10) {
				sendaimiko.pcAnimationCount = 0;
			}
		}

		// map_npc[][]の初期化
		map_npc.forEach((row, i) => {
			row.forEach((value, j) => {
				map_npc[i][j] = 0;
			});
		});

		// let x = sendaimiko.x /32;
		// let y = sendaimiko.y /16;
		let x = sendaimiko.pos_x /32;
		let y = sendaimiko.pos_y /16;

		// console.log(`x: ${x}`);
		// console.log(`y: ${y}`);
		map_npc[y][x] = 1;
		let x2 = x - 1;
		let y2 = y - 1;
		map_npc[y2][x2] = 2;
		let x3 = x;
		let y3 = y - 2;
		map_npc[y3][x3] = 2;
		let x4 = x + 1;
		let y4 = y - 1;
		map_npc[y4][x4] = 2;
		let x5 = x - 1;
		let y5 = y - 3;
		map_npc[y5][x5] = 2;
		let x6 = x;
		let y6 = y - 4;
		map_npc[y6][x6] = 2;
		let x7 = x + 1;
		let y7 = y - 3;
		map_npc[y7][x7] = 2;
		let x8 = x - 1;
		let y8 = y - 5;
		map_npc[y8][x8] = 2;
		let x9 = x + 2;
		let y9 = y - 2;
		map_npc[y9][x9] = 2;
		let x10 = x - 2;
		let y10 = y - 2;
		map_npc[y10][x10] = 2;
		let x11 = x - 1;
		let y11 = y - 7;
		map_npc[y11][x11] = 2;
		let x12 = x;
		let y12 = y - 6;
		map_npc[y12][x12] = 2;
		let x13 = x + 1;
		let y13 = y - 5;
		map_npc[y13][x13] = 2;
		let x14 = x + 1;
		let y14 = y - 7;
		map_npc[y14][x14] = 2;
		let x15 = x + 2;
		let y15 = y - 4;
		map_npc[y15][x15] = 2;
		let x16 = x + 3;
		let y16 = y - 3;
		map_npc[y16][x16] = 2;
		// console.log(`map_npc[y][x]: ${map_npc[y][x]}`);

		//先代巫女の瞬き(ランダム)
		let rnd_mabataki = Math.floor(Math.random() * 200);
		if ((rnd_mabataki === 0) && (sendaimiko.blinkCount === 0)) {
			sendaimiko.blinkCount++;
		}
		if ((sendaimiko.blinkCount > 0) && (sendaimiko.blinkCount < 4)) {
			sendaimiko.animation = 9;
			sendaimiko.blinkCount++;
		} else {
			sendaimiko.blinkCount = 0;
		}

		//先代巫女画像を表示
		ctx.drawImage(sendaimiko.img,
			sendaimiko.size_width * sendaimiko.animation,
			sendaimiko.size_height * sendaimiko.direction,
			sendaimiko.size_width,
			sendaimiko.size_height,
			sendaimiko.x,
			sendaimiko.y,
			sendaimiko.size_width,
			sendaimiko.size_height
		);
	}

	//霊夢画像を表示(※寝室のスリープモード時は、非表示)
	if (!reimu.actionpointFlg_sleep) {
		//霊夢画像を表示
		ctx.drawImage(reimu.img,
			reimu.size_width * reimu.animation,
			reimu.size_height * reimu.direction,
			reimu.size_width,
			reimu.size_height,
			reimu.x,
			reimu.y,
			reimu.size_width,
			reimu.size_height
		);
	}

	if (map[map_hakureijinjya.before_y][map_hakureijinjya.before_x] === 5 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 5) {
		//調理テーブル画像表示
		ctx.drawImage(cookingtable, 32*29, 16*5);
	}

	// if (map[map_hakureijinjya.before_y][map_hakureijinjya.before_x] === 3 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 3 ||
	// 	map_enemy[enemy_01.before_y][enemy_01.before_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 3 || map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 1) {
	if (map[map_hakureijinjya.before_y][map_hakureijinjya.before_x] === 3 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 3) {
		//炬燵画像表示
		ctx.drawImage(kotatu.img, 32*28, 16*20);
		// 炬燵(上)画像表示の時、フラグとtrueに変更
		kotatu.upimgFlg = true;
	} else {
		// 炬燵(上)画像非表示の時、フラグをfalseに初期化
		kotatu.upimgFlg = false;
	}

	// パソコン業務する先代巫女の手元(※睡眠と食事をしていない時で炬燵(上)画像表示フラグがtrueの時)
	if((sendaimiko.eatFlg === false) && (sendaimiko.sleepFlg === false) && kotatu.upimgFlg) {
		//先代巫女の手元画像を表示
		ctx.drawImage(sendaimiko_hand.img,
			sendaimiko_hand.size_width * sendaimiko_hand.animation,
			sendaimiko_hand.size_height * sendaimiko_hand.direction,
			sendaimiko_hand.size_width,
			sendaimiko_hand.size_height,
			sendaimiko_hand.x,
			sendaimiko_hand.y,
			sendaimiko_hand.size_width,
			sendaimiko_hand.size_height
		);
	}

	// パソコン業務する先代巫女(※睡眠と食事をしていない時でmap_npcの座標値が2の時)
	if((sendaimiko.eatFlg === false) && (sendaimiko.sleepFlg === false) && (map_npc[map_hakureijinjya.y][map_hakureijinjya.x] === 2 || map_npc[map_hakureijinjya.before_y][map_hakureijinjya.before_x] === 2)) {
		//先代巫女画像を表示
		ctx.drawImage(sendaimiko.img,
			sendaimiko.size_width * sendaimiko.animation,
			sendaimiko.size_height * sendaimiko.direction,
			sendaimiko.size_width,
			sendaimiko.size_height,
			sendaimiko.x,
			sendaimiko.y,
			sendaimiko.size_width,
			sendaimiko.size_height
		);
	}

	if (reimu.actionpointFlg_eat) {
		//食事(朝食)画像表示
		ctx.drawImage(breakfast, 32*28, 16*20);
	}

	// if (map[map_hakureijinjya.before_y][map_hakureijinjya.before_x] === 2 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 2) {
	// 	if (!((map_hakureijinjya.before_y === 28 && map_hakureijinjya.before_x === 8) ||
	// 	(map_hakureijinjya.before_y === 29 && map_hakureijinjya.before_x === 7) ||
	// 	(map_hakureijinjya.before_y === 27 && map_hakureijinjya.before_x === 7))) {
	// 		//奉納箱を表示(X座標:192px, Y座標:480px, サイズ(幅):96px, サイズ(高さ):80px)
	// 		ctx.drawImage(hounoubako, 192, 480);
	// 	}

	// 	//おみくじ箱を表示(X座標:320px, Y座標:544px, サイズ:64px)
	// 	if (omikuzibako.mouseoverFlg) {
	// 		ctx.drawImage(omikuzibako.img,
	// 			80,
	// 			0,
	// 			80,
	// 			80,
	// 			312,
	// 			536,
	// 			80,
	// 			80
	// 		);
	// 	} else {
	// 		ctx.drawImage(omikuzibako.img,
	// 			0,
	// 			0,
	// 			80,
	// 			80,
	// 			312,
	// 			536,
	// 			80,
	// 			80
	// 		);
	// 	}
	// }

	if (map[map_hakureijinjya.before_y][map_hakureijinjya.before_x] === 4 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 4) {
		//奉納箱を表示(X座標:192px, Y座標:480px, サイズ(幅):96px, サイズ(高さ):80px)
		ctx.drawImage(hounoubako, 192, 480);
	}

	if (map[map_hakureijinjya.before_y][map_hakureijinjya.before_x] === 2 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 2) {
		//おみくじ箱を表示(X座標:320px, Y座標:544px, サイズ:64px)
		if (omikuzibako.mouseoverFlg) {
			ctx.drawImage(omikuzibako.img,
				80,
				0,
				80,
				80,
				312,
				536,
				80,
				80
			);
		} else {
			ctx.drawImage(omikuzibako.img,
				0,
				0,
				80,
				80,
				312,
				536,
				80,
				80
			);
		}
	}

	// 	人物、家具に隠れる時以外、敵01上画像表示
	if (enemy_01.flg && ((map_enemy[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || map_enemy[enemy_01.before_y][enemy_01.before_x] === 0) &&
		(map_npc[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 && map_npc[enemy_01.before_y][enemy_01.before_x] === 0) &&
		 (map_player[enemy_01.map_hakureijinjya_enemy01_y][enemy_01.map_hakureijinjya_enemy01_x] === 0 || [enemy_01.before_y][enemy_01.before_x] === 0))) {

		//敵01画像を表示
		ctx.drawImage(enemy_01.img,
			enemy_01.size_width * enemy_01.animation,
			enemy_01.size_height * enemy_01.direction,
			enemy_01.size_width,
			enemy_01.size_height,
			enemy_01.x,
			enemy_01.y,
			enemy_01.size_width,
			enemy_01.size_height
		);
	}

	//アカウント全体でのトップスコアを取得
	if (top_scorenumber.flg) {
		if (top_scorenumber.count === 1) {
			top_score_select ();
			top_scorenumber.flg = false;
		} else {
			top_scorenumber.count++;
		}
	} else {
		top_scorenumber.count = 0;
	}

	//霊夢の札攻撃アニメーション処理
	// if (kougekibtn.flg && (key.left === false) && (key.up === false) && (key.down === false) && (key.right === false)) {
	if (kougekibtn.flg) {

		// console.log("攻撃処理開始");
		reimu.animation = 7;
		kougekibtn.count++;
		if (kougekibtn.count === 20) {
			// console.log("攻撃アニメーション2");
			reimu.animation = 8;

			kougekiyouohuda.flg = true;
			kougekiyouohuda.syokiitiFlg = true;
			kougekiyouohuda_array.push(Object.assign( {}, kougekiyouohuda));

		} else if ((kougekibtn.count > 20) && (kougekibtn.count <= 30)) {
			// console.log("攻撃アニメーション3");
			reimu.animation = 9;
		}
		if (kougekibtn.count >= 30) {
			// console.log("攻撃ボタン初期化");
			kougekibtn.count = 0;
			if (kougekibtn.situation === 0) {
				kougekibtn.flg = false;
			}
		}
	}

	kougekiyouohuda_array.forEach(element => {
		if (element.flg) {
			//お札位置調整
			if (element.syokiitiFlg) {
				// console.log("お札位置調整");
				if (reimu.direction === 0) {
					element.animation = 0;
					element.x = reimu.x; //element.x = reimu.x;
					element.y = reimu.y + 96; //element.y = reimu.y + 90;
				} else if (reimu.direction === 1) {
					element.animation = 1;
					element.x = reimu.x + 64; //element.x = reimu.x + 50;
					element.y = reimu.y + 96; //element.y = reimu.y + 90;
				} else if (reimu.direction === 2) {
					element.animation = 2;
					element.x = reimu.x + 96; //element.x = reimu.x + 90;
					element.y = reimu.y + 64; //element.y = reimu.y + 50;
				} else if (reimu.direction === 3) {
					element.animation = 3;
					element.x = reimu.x - 32; //element.x = reimu.x - 25;
					element.y = reimu.y + 48; //element.y = reimu.y + 50;
				}

				element.keepDirection = reimu.direction;
				element.syokiitiFlg = false;
			}
			if (element.keepDirection === 0) {
				// console.log("お札移動");
				element.x -= 4;
				element.y += 2;
			} else if (element.keepDirection === 1) {
				element.x += 4;
				element.y += 2;
			} else if (element.keepDirection === 2) {
				element.x += 4;
				element.y -= 2;
			} else if (element.keepDirection === 3) {
				element.x -= 4;
				element.y -= 2;
			}

			// console.log(`element.x: ${element.x}`);
			// console.log(`element.y: ${element.y}`);
			let x = element.x % 32;
			let y = element.y % 16;
			map_hakureijinjya.kougekiyouohuda_x =1;
			map_hakureijinjya.kougekiyouohuda_y =1;
			//x座標、y座標が割り切れる(0)時、位置情報取得
			if ((x === 0) && (y === 0)) {
				map_hakureijinjya.kougekiyouohuda_x = element.x/32;
				map_hakureijinjya.kougekiyouohuda_y = element.y/16;
			}
			// 位置情報が「0」のままの時は、移動処理を続け、「1」に変わった時は表示処理を終了する
			if (map_kougekiyou[map_hakureijinjya.kougekiyouohuda_y][map_hakureijinjya.kougekiyouohuda_x] === 0) {
				//攻撃用お札画像を表示
				// console.log("お札表示");
				ctx.drawImage(element.img,
					element.size_width * element.animation,
					element.size_height * element.direction,
					element.size_width,
					element.size_height,
					element.x,
					element.y,
					element.size_width,
					element.size_height
				);

				if (enemy_01.flg) {
					//お札あたり判定位置を中心位置に修正
					let elementCenter_x = element.x + 20;
					let elementCenter_y = element.y + 10;

					//敵01のあたり判定範囲を設定
					enemy_01.start_x =  enemy_01.x + 16;
					enemy_01.end_x = enemy_01.x + 48;
					enemy_01.start_y =  enemy_01.y + 32;
					enemy_01.end_y = enemy_01.y + 56;

					if ((elementCenter_x > enemy_01.start_x && elementCenter_x < enemy_01.end_x) &&
					(elementCenter_y > enemy_01.start_y && elementCenter_y < enemy_01.end_y)) {
						// console.log("敵あたり");
						enemy_01.flg = false;
						pityun_01.flg = true;
						//敵ピチューン位置を設定
						pityun_01.x = enemy_01.x + 16;
						pityun_01.y = enemy_01.y + (16*3);
						//敵の位置を場外に設定
						enemy_01.x = 0;
						enemy_01.y = 0;
						enemy_01.houkouChange = 0;
						enemy_01.houkouChangeFlg = false;
						enemy_01.houkouChangeFlgCount = 0;
						enemy_01.houkouChangeFlgCount2 = 0;
						enemy_01.center_x = enemy_01.x + 32;
						enemy_01.center_y = enemy_01.y + 40;
						kougekiyouohuda_array.shift();
						//スコア加算(MAX999,999まで)
						if (reimu.score < 999999) {
							reimu.score += 1;
						}

						//スコアがベストスコアより大きい時、ベストスコアを更新
						if (reimu.score > reimu.best_score) {
							reimu.best_score = reimu.score;
						}

						//スコアとベストスコア更新
						reimu_scoreUpdate ();

						//アカウント全体でのトップスコアのフラグ起動(※スコアとベストスコア更新されるまでのタイムラグを回避する為)
						// top_score_select ();
						top_scorenumber.flg = true;
					}
				}

			} else {
				element.flg = false;
				kougekiyouohuda_array.shift();
				// console.log("お札停止");
			}
		}
	}
	);

	// console.log(`enemy01_danmaku.x: ${enemy01_danmaku.x}`);
	// console.log(`enemy01_danmaku.y: ${enemy01_danmaku.y}`);

	//敵01弾幕の発射(ランダム)
	if ((enemy01_danmaku.flg === false) && ((enemy_01.x !== 0) && (enemy_01.y !== 0))
		&& (!reimu.actionpointFlg_sleep) && (!reimu.actionpointFlg_eat) && (!reimu.actionpointFlg_break) && (!reimu.actionpointFlg_cooking)) {
		let rnd = Math.floor(Math.random() * 200);
		if (rnd === 0) {
			enemy01_danmaku.flg = true;
		}
	}

	// if (enemy01_danmaku.flg && (enemy_01.x !== 0) && (enemy_01.y !== 0)) {
	if (enemy01_danmaku.flg) {
		if (enemy01_danmaku.syokiitiFlg) {
			//敵01位置から弾幕位置初期値
			enemiesDanmaku_appearancePosition();
			// if ((enemy_01.x === 0) && (enemy_01.y === 0) ) {
			// 	enemy01_danmaku.flg = false;
			// }
		} else {

			if (enemy01_danmaku.houkou === 'left') {
				enemy01_danmaku.x -= 4;
				enemy01_danmaku.y -= 2;
			} else if (enemy01_danmaku.houkou === 'down') {
				enemy01_danmaku.x -= 4;
				enemy01_danmaku.y += 2;
			} else if (enemy01_danmaku.houkou === 'up') {
				enemy01_danmaku.x += 4;
				enemy01_danmaku.y -= 2;
			} else if (enemy01_danmaku.houkou === 'right') {
				enemy01_danmaku.x += 4;
				enemy01_danmaku.y += 2;
			}
		}

		let x = enemy01_danmaku.x % 32;
		let y = enemy01_danmaku.y % 16;
		map_hakureijinjya.enemy01_kougekiyoudanmaku_x =1;
		map_hakureijinjya.enemy01_kougekiyoudanmaku_y =1;
		//x座標、y座標が割り切れる(0)時、位置情報取得
		if ((x === 0) && (y === 0)) {
			map_hakureijinjya.enemy01_kougekiyoudanmaku_x = enemy01_danmaku.x/32;
			map_hakureijinjya.enemy01_kougekiyoudanmaku_y = enemy01_danmaku.y/16;
		}

		// console.log(`map_kougekiyou[map_hakureijinjya.enemy01_kougekiyoudanmaku_y][map_hakureijinjya.enemy01_kougekiyoudanmaku_x]:
		// 	${map_kougekiyou[map_hakureijinjya.enemy01_kougekiyoudanmaku_y][map_hakureijinjya.enemy01_kougekiyoudanmaku_x]}`);

		//敵攻撃用弾幕画像を表示
		if (map_kougekiyou[map_hakureijinjya.enemy01_kougekiyoudanmaku_y][map_hakureijinjya.enemy01_kougekiyoudanmaku_x] === 0) {
			// console.log("敵攻撃用弾幕表示");
			ctx.drawImage(enemy01_danmaku.img,
				enemy01_danmaku.size_width * enemy01_danmaku.animation,
				enemy01_danmaku.size_height * enemy01_danmaku.direction,
				enemy01_danmaku.size_width,
				enemy01_danmaku.size_height,
				enemy01_danmaku.x,
				enemy01_danmaku.y,
				enemy01_danmaku.size_width,
				enemy01_danmaku.size_height
			);
			enemy01_danmaku.syokiitiFlg = false;
		} else {
			enemy01_danmaku.syokiitiFlg = true;
			// if (enemy_01.flg === false) {
			enemy01_danmaku.flg = false;
			enemy01_danmaku.x = 0;
			enemy01_danmaku.y = 0;
			enemy01_danmaku.center_x = enemy01_danmaku.x + 16;
			enemy01_danmaku.center_y = enemy01_danmaku.y + 24;
			// }
		}
	}

	//霊夢のあたり判定範囲を設定
	reimu.start_x = reimu.x + 48;
	reimu.end_x = reimu.x + 80;
	reimu.start_y = reimu.y + 32;
	reimu.end_y = reimu.y + 128;

	if (pityun_01.flg) {
		// console.log("敵ピチューン表示");
		//敵ピチューン01画像を表示
		ctx.drawImage(pityun_01.img,
			pityun_01.size * pityun_01.animation,
			pityun_01.size * pityun_01.direction,
			pityun_01.size,
			pityun_01.size,
			pityun_01.x,
			pityun_01.y,
			pityun_01.size,
			pityun_01.size
		);

		let pityun01_Center_x = pityun_01.x + 16;
		let pityun01_Center_y = pityun_01.y + 16;

		//霊夢が敵ピチューンを獲った時、敵を表示しなおす
		if (((pityun01_Center_x > reimu.start_x) && (pityun01_Center_x < reimu.end_x)) &&
		((pityun01_Center_y > reimu.start_y) && (pityun01_Center_y < reimu.end_y))) {
			//敵01ピチューンを取得し、霊夢のMAX時のHPより少ない時、霊夢のHPが回復する
			if (reimu.hp < reimu.max_hp) {
				reimu.hp += 20;
				if (reimu.hp >= reimu.max_hp) {
					reimu.hp = reimu.max_hp;
				}
				//霊夢のステータスを更新する
				reimu_hpUpdate();
			}
			if (reimu.lv < 10) {
				//経験値加算
				reimu.exp += 1;
				//霊夢のHP回復または経験値またはLVアップ更新
				reimu_expOrLvUpDate();
			}

			pityun_01.flg = false;
			//敵消滅後、敵を初期値に設定
			enemies_appearancePosition();
			//敵01位置から弾幕位置初期値
			enemy01_danmaku.syokiitiFlg = true;
			// enemy01_danmaku.flg = true;
			enemiesDanmaku_appearancePosition();
			// enemy_01.x = 512;
			// enemy_01.y = 288;
			// enemy_01.move = 0;
			// enemy_01.flg = true;
			// enemy_01.count = 0;
			// enemy_01.houkou = '';
		}
	}

	//敵01中央位置設定
	enemy_01.center_x = enemy_01.x + 32;
	enemy_01.center_y = enemy_01.y + 40;
	//敵01の弾幕中央位置設定
	enemy01_danmaku.center_x = enemy01_danmaku.x + 16;
	enemy01_danmaku.center_y = enemy01_danmaku.y + 24;

	// console.log(`reimu.start_x: ${reimu.start_x}`);
	// console.log(`enemy01_danmaku.center_x: ${enemy01_danmaku.center_x}`);
	// console.log(`reimu.start_y: ${reimu.start_y}`);
	// console.log(`enemy01_danmaku.center_y: ${enemy01_danmaku.center_y}`);

	// 敵中央位置または敵01の攻撃弾幕が霊夢のあたり判定範囲に入った時、処理を開始
	if (((enemy_01.center_x > reimu.start_x && enemy_01.center_x < reimu.end_x) &&
	(enemy_01.center_y > reimu.start_y && enemy_01.center_y < reimu.end_y) && enemy_01.flg)
	||
	((enemy01_danmaku.center_x > reimu.start_x && enemy01_danmaku.center_x < reimu.end_x) &&
	(enemy01_danmaku.center_y > reimu.start_y && enemy01_danmaku.center_y < reimu.end_y) && enemy01_danmaku.flg)
	// (enemy01_danmaku.center_y > reimu.start_y && enemy01_danmaku.center_y < reimu.end_y))
	) {
		//敵01の攻撃弾幕を初期値
		// enemy01_danmaku.syokiitiFlg = true;
		// enemy01_danmaku.flg = false;
		// enemy01_danmaku.x = 0;
		// enemy01_danmaku.y = 0;
		// enemy01_danmaku.center_x = enemy01_danmaku.x + 16;
		// enemy01_danmaku.center_y = enemy01_danmaku.y + 24;

		//霊夢のピチューン画像の位置を設定
		pityun_reimu.x = reimu.x + 32 + 16;
		pityun_reimu.y = reimu.y + (16*6);
		if ((pityun_reimu.count === 0) && (reimu.hp <= 0)) {
			pityun_reimu_array.push(Object.assign( {}, pityun_reimu));
			pityun_reimu.count++;

			// enemy01_danmaku.syokiitiFlg = true;
			// enemy01_danmaku.flg = false;
			// enemy01_danmaku.x = 0;
			// enemy01_danmaku.y = 0;
			// enemy01_danmaku.center_x = enemy01_danmaku.x + 16;
			// enemy01_danmaku.center_y = enemy01_danmaku.y + 24;
		} else if (pityun_reimu.count2 === 0) {
			//敵01より攻撃を受け、霊夢のHPが減少する
			reimu.hp -= 10;
			pityun_reimu.count2++;
			if (reimu.hp > 0) {
				//敵01の攻撃弾幕を初期値
				enemy01_danmaku.syokiitiFlg = true;
				enemy01_danmaku.flg = false;
				enemy01_danmaku.x = 0;
				enemy01_danmaku.y = 0;
				enemy01_danmaku.center_x = enemy01_danmaku.x + 16;
				enemy01_danmaku.center_y = enemy01_danmaku.y + 24;
			}
		}
		//霊夢のステータスを更新する
		reimu_hpUpdate();
		// console.log(pityun_reimu_array);
		//スコアの値を0にリセット
		reimu.score = 0;
		//スコアとベストスコア更新
		reimu_scoreUpdate ();
	}

	if (pityun_reimu.count3 < 30) {
		pityun_reimu.count3++;
	} else {
		pityun_reimu.count2 = 0;
		pityun_reimu.count3 = 0;
	}

	// console.log(pityun_reimu_array);
	pityun_reimu_array.forEach(element => {
		//霊夢のピチューン画像の中心位置を設定
		element.center_x = element.x + 16;
		element.center_y = element.y + 16;

		//霊夢ピチューン位置が霊夢のあたり判定範囲に入った時かつ霊夢ピチューンフラグが1(表示フラグ)の時、霊夢ピチューン画像を消す
		if ((element.center_x > reimu.start_x && element.center_x < reimu.end_x) &&
		(element.center_y > reimu.start_y && element.center_y < reimu.end_y) && (element.flgCount === 1))  {
			element.flgCount = 2;
			//霊夢ピチューンを取得し、霊夢のMAX時のHPより少ない時、霊夢のHPが回復する
			if (reimu.hp < reimu.max_hp) {
				reimu.hp += 10;
				if (reimu.hp >= reimu.max_hp) {
					reimu.hp = reimu.max_hp;
				}
				//霊夢のステータスを更新する
				reimu_hpUpdate();
			}
			// console.log("霊夢ピチューン消す");
		}

		// 敵中央位置または敵01の攻撃弾幕が霊夢のあたり判定範囲に入った時かつ霊夢ピチューンフラグが0(初期フラグ)の時、処理を開始
		if ((((enemy_01.center_x > reimu.start_x && enemy_01.center_x < reimu.end_x) &&
		(enemy_01.center_y > reimu.start_y && enemy_01.center_y < reimu.end_y) && enemy_01.flg)
		||
		((enemy01_danmaku.center_x > reimu.start_x && enemy01_danmaku.center_x < reimu.end_x) &&
		(enemy01_danmaku.center_y > reimu.start_y && enemy01_danmaku.center_y < reimu.end_y) && enemy01_danmaku.flg))
		// (enemy01_danmaku.center_y > reimu.start_y && enemy01_danmaku.center_y < reimu.end_y)))
		&& (element.flgCount === 0)) {

			// console.log("敵中央位置が霊夢のあたり判定範囲に入った");
			//霊夢がやられた時、霊夢の初期値設定
			reimu.x = reimu.respawn_x;
			reimu.y = reimu.respawn_y;
			reimu.pos_x = reimu.x + 32*1;
			reimu.pos_y = reimu.y + 16*7;
			reimu.move = 0;
			reimu.direction = 0;
			reimu.animation = 1;
			pityun_reimu.count = 0;

			//敵01の攻撃弾幕を初期値
			enemy01_danmaku.syokiitiFlg = true;
			enemy01_danmaku.flg = false;
			enemy01_danmaku.x = 0;
			enemy01_danmaku.y = 0;
			enemy01_danmaku.center_x = enemy01_danmaku.x + 16;
			enemy01_danmaku.center_y = enemy01_danmaku.y + 24;
			reimu.hp += 10;
			//霊夢のステータスを更新する
			reimu_hpUpdate();
			element.flgCount = 1;
		} //霊夢ピチューンフラグが1(表示フラグ)の時
		else if (element.flgCount === 1) {
			//霊夢ピチューン画像を表示
			// console.log.apply("霊夢ピチューン画像を表示");
			ctx.drawImage(element.img,
				element.size * element.animation,
				element.size * element.direction,
				element.size,
				element.size,
				element.x,
				element.y,
				element.size,
				element.size
			);
		}
	});

	// 霊夢ピチューンフラグ2(非表示)の場合、配列から削除
	pityun_reimu_array.forEach((element, i) => {
		if (element.flgCount === 2) {
			// console.log(`配列削除 i=${i} `);
			pityun_reimu_array.splice(i, 1);
		}
	});

	// let el = document.getElementById("canvas");

	// $("#canvas").setTouchStart(function(event){
    // // touch時の処理を実装
	// 	console.log("touch時の処理を実装");
	// });

	canvas.addEventListener("pointerdown", pointerdownfunc, false);
	canvas.addEventListener("pointerup", pointerupfunc, false);

	canvas.addEventListener("touchstart", touchstartfunc, {passive: true});
	canvas.addEventListener("touchmove", touchmovefunc, {passive: true});
	canvas.addEventListener("touchcancel ", touchcancelfunc, false);
	canvas.addEventListener("touchend", touchendfunc, false);

	canvas.addEventListener("click", clickfunc, false);
	canvas.addEventListener("mousemove", mousemovefunc, false);
	canvas.addEventListener("mousedown", mousedownfunc, false);
	canvas.addEventListener("mouseup", mouseupfunc, false);
	// canvas.addEventListener("mouseover", mouseoverfunc, false);
	// canvas.addEventListener("mouseout", mouseoutfunc, false);

	addEventListener("keydown", keydownfunc, false);
	addEventListener("keyup", keyupfunc, false);

	//方向キーが押されている場合は、霊夢が移動する
	if ((reimu.move === 0) && (kougekibtn.flg === false)) {
		//霊夢の画像を切り替える
		//霊夢の瞬き(ランダム)
		let rnd = Math.floor(Math.random() * 200);
		if (reimu.direction === 0 || reimu.direction === 1) {
			// console.log(`霊夢の瞬き: rnd= ${rnd}`);
			if ((rnd === 0) && (reimu.blinkCount === 0)) {
				// reimu.animation = 3;
				reimu.blinkCount++;
				// console.log(`reimu.animation = ${reimu.animation}`);
			}
			if ((reimu.blinkCount > 0) && (reimu.blinkCount < 4)) {
				reimu.animation = 3;
				reimu.blinkCount++;
			} else {
				reimu.blinkCount = 0;
				reimu.animation = 1;
				// console.log(`reimu.animation = ${reimu.animation}`);
			}
		// } else if (reimu.actionpointFlg_cooking) {
			//霊夢の調理画像を設定
			// reimu.direction = 3;
			// reimu.animation = 3;
		} else reimu.animation = 1;

		//霊夢の移動時、画像切り替える
		if (key.left === true || arrow.left === true) {
			//おみくじを非表示にする
			omikuzi.displayFlg = false;
			//おみくじの表示をリセット
			omikuzi.count = 0;
			omikuzi.scale = 0;
			//SQLデータからテキストを取得する処理の初期化
			reimu.textcount = 0;
			reimu.textcount2 = 0;
			//霊夢のテキストを非表示にする
			reimu.textFlg  = false;
			//先代巫女のテキストを非表示にする
			sendaimiko.textFlg = false;
			//テキスト表示時間を初期化
			reimu.text_viewCount = 0;
			reimu.text_viewCount_1 = 0;
			sendaimiko.text_viewCount = 0;
			sendaimiko.text_viewCount_1 = 0;
			//クッキングボード初期化
			cookingboardIni();
			//クッキングのステップ1パラメータ初期化
			cooking_step1Ini();

			// map_hakureijinjya.x = reimu.x/32;
			// map_hakureijinjya.y = reimu.y/16;

			// 霊夢移動予定ポジション位置を配列インデックスに置き換え
			map_hakureijinjya.x = reimu.pos_x/32;
			map_hakureijinjya.y = reimu.pos_y/16;

			// map_hakureijinjya.before_x = map_hakureijinjya.x;
			// map_hakureijinjya.before_y = map_hakureijinjya.y;
			map_hakureijinjya.x--;
			map_hakureijinjya.y--;
			// console.log(`down_map_before_y: ${map_hakureijinjya.before_y}, down_map_before_x: ${map_hakureijinjya.before_x}`);
			// console.log(`left_map_y: ${map_hakureijinjya.y}, left_map_x: ${map_hakureijinjya.x}`);
			// console.log(`reimu.y: ${reimu.y}, reimu.x: ${reimu.x}`);
			// console.log(`[map_hakureijinjya.y]: ${[map_hakureijinjya.y]}`);
			// console.log(`[map_hakureijinjya.x]: ${[map_hakureijinjya.x]}`);
			// console.log(`map_npc[map_hakureijinjya.y][map_hakureijinjya.x]: ${map_npc[map_hakureijinjya.y][map_hakureijinjya.x]}`);
			if ((map[map_hakureijinjya.y][map_hakureijinjya.x] === 0 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 2 ||
				map[map_hakureijinjya.y][map_hakureijinjya.x] === 3 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 4 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 5) &&
				(map_npc[map_hakureijinjya.y][map_hakureijinjya.x] === 0 || map_npc[map_hakureijinjya.y][map_hakureijinjya.x] === 2)) {
				reimu.move = 32;
				key.push = 'left';
				reimu.direction = 3;
				reimu.animation = 1;
			} else {
				touchendfunc();
			}
		}
		else if (key.up === true || arrow.up === true) {
			//おみくじを非表示にする
			omikuzi.displayFlg = false;
			//おみくじの表示をリセット
			omikuzi.count = 0;
			omikuzi.scale = 0;
			//SQLデータからテキストを取得する処理の初期化
			reimu.textcount = 0;
			reimu.textcount2 = 0;
			//霊夢のテキストを非表示にする
			reimu.textFlg  = false;
			//先代巫女のテキストを非表示にする
			sendaimiko.textFlg = false;
			//テキスト表示時間を初期化
			reimu.text_viewCount = 0;
			reimu.text_viewCount_1 = 0;
			sendaimiko.text_viewCount = 0;
			sendaimiko.text_viewCount_1 = 0;
			//クッキングボード初期化
			cookingboardIni();
			//クッキングのステップ1パラメータ初期化
			cooking_step1Ini();

			// map_hakureijinjya.x = reimu.x/32;
			// map_hakureijinjya.y = reimu.y/16;

			// 霊夢移動予定ポジション位置を配列インデックスに置き換え
			map_hakureijinjya.x = reimu.pos_x/32;
			map_hakureijinjya.y = reimu.pos_y/16;

			// map_hakureijinjya.before_x = map_hakureijinjya.x;
			// map_hakureijinjya.before_y = map_hakureijinjya.y;
			map_hakureijinjya.x++;
			map_hakureijinjya.y--;
			// console.log(`down_map_before_y: ${map_hakureijinjya.before_y}, down_map_before_x: ${map_hakureijinjya.before_x}`);
			// console.log(`up_map_y: ${map_hakureijinjya.y}, up_map_x: ${map_hakureijinjya.x}`);
			// console.log(`reimu.y: ${reimu.y}, reimu.x: ${reimu.x}`);
			// console.log(`[map_hakureijinjya.y]: ${[map_hakureijinjya.y]}`);
			// console.log(`[map_hakureijinjya.x]: ${[map_hakureijinjya.x]}`);
			// console.log(`map_npc[map_hakureijinjya.y][map_hakureijinjya.x]: ${map_npc[map_hakureijinjya.y][map_hakureijinjya.x]}`);
			if ((map[map_hakureijinjya.y][map_hakureijinjya.x] === 0 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 2 ||
				map[map_hakureijinjya.y][map_hakureijinjya.x] === 3 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 4 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 5) &&
				(map_npc[map_hakureijinjya.y][map_hakureijinjya.x] === 0 || map_npc[map_hakureijinjya.y][map_hakureijinjya.x] === 2)) {
				reimu.move = 32;
				key.push = 'up';
				reimu.direction = 2;
				reimu.animation = 1;
			} else {
				touchendfunc();
			}
		}
		else if (key.right === true || arrow.right === true) {
			//おみくじを非表示にする
			omikuzi.displayFlg = false;
			//おみくじの表示をリセット
			omikuzi.count = 0;
			omikuzi.scale = 0;
			//SQLデータからテキストを取得する処理の初期化
			reimu.textcount = 0;
			reimu.textcount2 = 0;
			//霊夢のテキストを非表示にする
			reimu.textFlg  = false;
			//先代巫女のテキストを非表示にする
			sendaimiko.textFlg = false;
			//テキスト表示時間を初期化
			reimu.text_viewCount = 0;
			reimu.text_viewCount_1 = 0;
			sendaimiko.text_viewCount = 0;
			sendaimiko.text_viewCount_1 = 0;
			//クッキングボード初期化
			cookingboardIni();
			//クッキングのステップ1パラメータ初期化
			cooking_step1Ini();

			// map_hakureijinjya.x = reimu.x/32;
			// map_hakureijinjya.y = reimu.y/16;

			// 霊夢移動予定ポジション位置を配列インデックスに置き換え
			map_hakureijinjya.x = reimu.pos_x/32;
			map_hakureijinjya.y = reimu.pos_y/16;

			// map_hakureijinjya.before_x = map_hakureijinjya.x;
			// map_hakureijinjya.before_y = map_hakureijinjya.y;
			map_hakureijinjya.x++;
			map_hakureijinjya.y++;
			// console.log(`down_map_before_y: ${map_hakureijinjya.before_y}, down_map_before_x: ${map_hakureijinjya.before_x}`);
			// console.log(`right_map_y: ${map_hakureijinjya.y}, right_map_x: ${map_hakureijinjya.x}`);
			// console.log(`reimu.y: ${reimu.y}, reimu.x: ${reimu.x}`);
			// console.log(`[map_hakureijinjya.y]: ${[map_hakureijinjya.y]}`);
			// console.log(`[map_hakureijinjya.x]: ${[map_hakureijinjya.x]}`);
			// console.log(`map_npc[map_hakureijinjya.y][map_hakureijinjya.x]: ${map_npc[map_hakureijinjya.y][map_hakureijinjya.x]}`);
			if ((map[map_hakureijinjya.y][map_hakureijinjya.x] === 0 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 2 ||
				map[map_hakureijinjya.y][map_hakureijinjya.x] === 3 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 4 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 5) &&
				(map_npc[map_hakureijinjya.y][map_hakureijinjya.x] === 0 || map_npc[map_hakureijinjya.y][map_hakureijinjya.x] === 2)) {
				reimu.move = 32;
				key.push = 'right';
				reimu.direction = 1;
				reimu.animation = 1;
			} else {
				touchendfunc();
			}
		}
		else if (key.down === true || arrow.down === true) {
			//おみくじを非表示にする
			omikuzi.displayFlg = false;
			//おみくじの表示をリセット
			omikuzi.count = 0;
			omikuzi.scale = 0;
			//SQLデータからテキストを取得する処理の初期化
			reimu.textcount = 0;
			reimu.textcount2 = 0;
			//霊夢のテキストを非表示にする
			reimu.textFlg  = false;
			//先代巫女のテキストを非表示にする
			sendaimiko.textFlg = false;
			//テキスト表示時間を初期化
			reimu.text_viewCount = 0;
			reimu.text_viewCount_1 = 0;
			sendaimiko.text_viewCount = 0;
			sendaimiko.text_viewCount_1 = 0;
			//クッキングボード初期化
			cookingboardIni();
			//クッキングのステップ1パラメータ初期化
			cooking_step1Ini();

			// map_hakureijinjya.x = reimu.x/32;
			// map_hakureijinjya.y = reimu.y/16;

			// 霊夢移動予定ポジション位置を配列インデックスに置き換え
			map_hakureijinjya.x = reimu.pos_x/32;
			map_hakureijinjya.y = reimu.pos_y/16;

			// map_hakureijinjya.before_x = map_hakureijinjya.x;
			// map_hakureijinjya.before_y = map_hakureijinjya.y;
			map_hakureijinjya.x--;
			map_hakureijinjya.y++;
			// console.log(`down_map_before_y: ${map_hakureijinjya.before_y}, down_map_before_x: ${map_hakureijinjya.before_x}`);
			// console.log(`down_map_y: ${map_hakureijinjya.y}, down_map_x: ${map_hakureijinjya.x}`);
			// console.log(`reimu.y: ${reimu.y}, reimu.x: ${reimu.x}`);
			// console.log(`[map_hakureijinjya.y]: ${[map_hakureijinjya.y]}`);
			// console.log(`[map_hakureijinjya.x]: ${[map_hakureijinjya.x]}`);
			// console.log(`map_npc[map_hakureijinjya.y][map_hakureijinjya.x]: ${map_npc[map_hakureijinjya.y][map_hakureijinjya.x]}`);
			if ((map[map_hakureijinjya.y][map_hakureijinjya.x] === 0 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 2 ||
				map[map_hakureijinjya.y][map_hakureijinjya.x] === 3 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 4 || map[map_hakureijinjya.y][map_hakureijinjya.x] === 5) &&
				(map_npc[map_hakureijinjya.y][map_hakureijinjya.x] === 0 || map_npc[map_hakureijinjya.y][map_hakureijinjya.x] === 2)) {
				reimu.move = 32;
				key.push = 'down';
				reimu.direction = 0;
				reimu.animation = 1;
			} else {
				touchendfunc();
			}
		}

		// map_hakureijinjya.before_x = reimu.x/32;
		// map_hakureijinjya.before_y = reimu.y/16;

		// map_player[][]の初期化
		map_player.forEach((row, i) => {
			row.forEach((value, j) => {
				map_player[i][j] = 0;
			});
		});

		// 敵01が霊夢の後ろに移動した時に、霊夢の後ろに隠れるようにする為に、map_player座標に「2」を代入
		let x = reimu.pos_x /32;
		let y = reimu.pos_y /16;
		// map_player[y][x] = 2;
		let x2 = x - 1;
		let y2 = y - 1;
		map_player[y2][x2] = 2;
		let x3 = x + 1;
		let y3 = y - 1;
		map_player[y3][x3] = 2;
		let x4 = x - 2;
		let y4 = y - 2;
		map_player[y4][x4] = 2;
		let x5 = x;
		let y5 = y - 2;
		map_player[y5][x5] = 2;
		let x6 = x + 2;
		let y6 = y - 2;
		map_player[y6][x6] = 2;
		let x7 = x - 1;
		let y7 = y - 3;
		map_player[y7][x7] = 2;
		let x8 = x + 1;
		let y8 = y - 3;
		map_player[y8][x8] = 2;
		let x9 = x - 2;
		let y9 = y - 4;
		map_player[y9][x9] = 2;
		let x10 = x;
		let y10 = y - 4;
		map_player[y10][x10] = 2;
		let x11 = x + 2;
		let y11 = y - 4;
		map_player[y11][x11] = 2;
		let x12 = x - 1;
		let y12 = y - 5;
		if(y12 >= 0) {
			map_player[y12][x12] = 2;
			let x13 = x + 1;
			let y13 = y - 5;
			map_player[y13][x13] = 2;
		}
		let x14 = x - 2;
		let y14 = y - 6;
		if(y14 >= 0) {
			map_player[y14][x14] = 2;
			let x15 = x;
			let y15 = y - 6;
			map_player[y15][x15] = 2;
			let x16 = x + 2;
			let y16 = y - 6;
			map_player[y16][x16] = 2;
		}
		let x17 = x - 1;
		let y17 = y - 7;
		if(y17 >= 0) {
			map_player[y17][x17] = 2;
			let x18 = x + 1;
			let y18 = y - 7;
			map_player[y18][x18] = 2;
		}

		// 霊夢移動前ポジションを配列インデックスに置き換え
		map_hakureijinjya.before_x = reimu.pos_x/32;
		map_hakureijinjya.before_y = reimu.pos_y/16;

		// console.log(`map_before_y: ${map_hakureijinjya.before_y}, map_before_x: ${map_hakureijinjya.before_x}`);
	}

	//reimu.moveが0より大きい場合は、4pxずつ移動を続ける
	if (reimu.move > 0) {
		reimu.move -= 4; //4
		if (reimu.move === 16 || reimu.move === 32) {
			//0と1を交互に取得する
			reimu.toggleForAnimation ^= 1;
			//reimu.toggleForAnimationの数値によって、霊夢の画像を切り替える
			if (reimu.toggleForAnimation === 0) reimu.animation = 2;
			else reimu.animation = 0;
		}

		if (key.push === 'left') {
			reimu.x -= 4; //4
			reimu.y -= 2; //2
		}

		if (key.push === 'up') {
			reimu.x += 4; //4
			reimu.y -= 2; //2
		}
		if (key.push === 'right') {
			reimu.x += 4; //4
			reimu.y += 2; //2
		}
		if (key.push === 'down') {
			reimu.x -= 4; //4
			reimu.y += 2; //2
		}
		// 霊夢のポジションに反映
		reimu.pos_x = reimu.x + 32*1;
		reimu.pos_y = reimu.y + 16*7;
	}

	//陰陽玉の位置を変更する
	if (reimu.direction === 0) { //down
		onmyoudama.x = reimu.x;
		onmyoudama.y = reimu.y + 24;
		onmyoudama.next_x = map_hakureijinjya.x - 1;
		onmyoudama.next_y = map_hakureijinjya.y - 1;
		onmyoudama.before_x = map_hakureijinjya.before_x - 1;
		onmyoudama.before_y = map_hakureijinjya.before_y - 1;
		onmyoudama2.x = reimu.x + 112;
		onmyoudama2.y = reimu.y + 80;
		onmyoudama2.next_x = map_hakureijinjya.x + 1;
		onmyoudama2.next_y = map_hakureijinjya.y + 1;
		onmyoudama2.before_x = map_hakureijinjya.before_x + 1;
		onmyoudama2.before_y = map_hakureijinjya.before_y + 1;
	} else if (reimu.direction === 1) { //right
		onmyoudama.x = reimu.x - 16;
		onmyoudama.y = reimu.y + 72;
		onmyoudama.next_x = map_hakureijinjya.x - 1;
		onmyoudama.next_y = map_hakureijinjya.y + 1;
		onmyoudama.before_x = map_hakureijinjya.before_x - 1;
		onmyoudama.before_y = map_hakureijinjya.before_y + 1;
		onmyoudama2.x = reimu.x + 96;
		onmyoudama2.y = reimu.y + 16;
		onmyoudama2.next_x = map_hakureijinjya.x + 1;
		onmyoudama2.next_y = map_hakureijinjya.y - 1;
		onmyoudama2.before_x = map_hakureijinjya.before_x + 1;
		onmyoudama2.before_y = map_hakureijinjya.before_y - 1;
	} else if (reimu.direction === 2) { //top
		onmyoudama.x = reimu.x - 16;
		onmyoudama.y = reimu.y + 16;
		onmyoudama.next_x = map_hakureijinjya.x - 1;
		onmyoudama.next_y = map_hakureijinjya.y - 1;
		onmyoudama.before_x = map_hakureijinjya.before_x - 1;
		onmyoudama.before_y = map_hakureijinjya.before_y - 1;
		onmyoudama2.x = reimu.x + 104;
		onmyoudama2.y = reimu.y + 72;
		onmyoudama2.next_x = map_hakureijinjya.x + 1;
		onmyoudama2.next_y = map_hakureijinjya.y + 1;
		onmyoudama2.before_x = map_hakureijinjya.before_x + 1;
		onmyoudama2.before_y = map_hakureijinjya.before_y + 1;
	} else if (reimu.direction === 3) { //left
		onmyoudama.x = reimu.x - 8;
		onmyoudama.y = reimu.y + 72;
		onmyoudama.next_x = map_hakureijinjya.x - 1;
		onmyoudama.next_y = map_hakureijinjya.y + 1;
		onmyoudama.before_x = map_hakureijinjya.before_x - 1;
		onmyoudama.before_y = map_hakureijinjya.before_y + 1;
		onmyoudama2.x = reimu.x + 112;
		onmyoudama2.y = reimu.y + 16;
		onmyoudama2.next_x = map_hakureijinjya.x + 1;
		onmyoudama2.next_y = map_hakureijinjya.y - 1;
		onmyoudama2.before_x = map_hakureijinjya.before_x + 1;
		onmyoudama2.before_y = map_hakureijinjya.before_y - 1;
	}

	//陰陽玉のアニメーション制御(0～31)
	onmyoudama.count++;
	if (onmyoudama.count === 3) {
		onmyoudama.count = 0;
		onmyoudama.animation++;
		if (onmyoudama.animation === 31) {
			onmyoudama.animation = 0;
		}
	}

	//陰陽玉2のアニメーション制御(0～31)
	onmyoudama2.count++;
	if (onmyoudama2.count === 3) {
		onmyoudama2.count = 0;
		onmyoudama2.animation++;
		if (onmyoudama2.animation === 31) {
			onmyoudama2.animation = 0;
		}
	}

	//陰陽玉画像を表示(※寝室のスリープモード時または居間の食事モード時、縁側の休憩時、料理時は、非表示)
	// ctx.drawImage(onmyoudama.img, 0, 0);
	if ((!reimu.actionpointFlg_sleep) && (!reimu.actionpointFlg_eat) && (!reimu.actionpointFlg_break) && (!reimu.actionpointFlg_cooking)) {

		// 陰陽玉,陰陽玉2の移動予定座標と移動前座標の配列インデックス数値が0未満の時、0を代入
		if(onmyoudama.next_x < 0 || onmyoudama.next_y < 0 || onmyoudama.before_x < 0 || onmyoudama.before_y < 0 ||
			onmyoudama2.next_x < 0 || onmyoudama2.next_y < 0 || onmyoudama2.before_x < 0 || onmyoudama2.before_y < 0) {
			onmyoudama.next_x = 0;
			onmyoudama.next_y = 0;
			onmyoudama.before_x = 0;
			onmyoudama.before_y = 0;
			onmyoudama2.next_x = 0;
			onmyoudama2.next_y = 0;
			onmyoudama2.before_x = 0;
			onmyoudama2.before_y = 0;
		}
		// console.log(`onmyoudama.next_x: ${onmyoudama.next_x}`);
		// console.log(`onmyoudama.next_y: ${onmyoudama.next_y}`);
		// console.log(`onmyoudama.before_x: ${onmyoudama.before_x}`);
		// console.log(`onmyoudama.before_y: ${onmyoudama.before_y}`);
		if(map_npc[onmyoudama.next_y][onmyoudama.next_x] === 0 && map_npc[onmyoudama.before_y][onmyoudama.before_x] === 0) {
			//陰陽玉画像を表示
			ctx.drawImage(onmyoudama.img,
				onmyoudama.size_width * onmyoudama.animation,
				onmyoudama.size_height * onmyoudama.direction,
				onmyoudama.size_width,
				onmyoudama.size_height,
				onmyoudama.x,
				onmyoudama.y,
				onmyoudama.size_width,
				onmyoudama.size_height
			);
		}

		// 陰陽玉2の移動予定座標と移動前座標の配列インデックス数値が0未満の時、0を代入
		if(map_npc[onmyoudama2.next_y][onmyoudama2.next_x] === 0 && map_npc[onmyoudama2.before_y][onmyoudama2.before_x] === 0) {
			//陰陽玉2画像を表示
			// ctx.drawImage(onmyoudama.img, 0, 0);
			ctx.drawImage(onmyoudama2.img,
				onmyoudama2.size_width * onmyoudama2.animation,
				onmyoudama2.size_height * onmyoudama2.direction,
				onmyoudama2.size_width,
				onmyoudama2.size_height,
				onmyoudama2.x,
				onmyoudama2.y,
				onmyoudama2.size_width,
				onmyoudama2.size_height
			);
		}
	}

	//霊夢のHP残量計算
	hp_gauge.size_width = Math.floor((reimu.hp * 63) / reimu.max_hp);

	//寝室のactionpointに入った時とそれ以外の時の霊夢のゲージ画像表示位置
	if (reimu.actionpointFlg_sleep) {

		//霊夢のゲージ画像位置を設定
		// gauge.x = 32 * 19;
		gauge.x = 32 * 18;
		// gauge.y = 16 * 12;
		gauge.y = 16 * 11;

		//霊夢のHPゲージ画像位置を設定
		hp_gauge.x = 32 * 19;
		hp_gauge.y = 16 * 12;

		//霊夢のLEVEL画像位置を設定
		level.x = 32 * 19 + 26;
		level.y = 16 * 11;

		//霊夢のLEVELUP画像位置を設定
		levelup.x = 32 * 18;
		levelup.y = 16 * 10;

		//霊夢のEXPUP画像位置を設定
		expup.x = 32 * 19;
		expup.y = 16 * 11;

	} else {

		//霊夢のゲージ画像位置を設定
		gauge.x = reimu.x;
		gauge.y = reimu.y - 16;

		//霊夢のHPゲージ画像位置を設定
		hp_gauge.x = reimu.x + 32;
		hp_gauge.y = reimu.y;

		//霊夢のLEVEL画像位置を設定
		level.x = reimu.x + 58;
		level.y = reimu.y - 16;

		//霊夢のLEVELUP画像位置を設定
		// levelup.x = reimu.x;
		// if (levelup.flg) {
		// 	levelup.y -= 0.5;
		// } else {
		// 	levelup.y = reimu.y - 32;
		// }

		//霊夢のEXPUP画像位置を設定
		// expup.x = reimu.x + 32;
		// if (expup.flg) {
		// 	expup.y -= 0.5;
		// } else {
		// 	expup.y = reimu.y - 16;
		// }
	}

	//霊夢のゲージ画像を表示
	ctx.drawImage(gauge.img,
		gauge.size_width * gauge.animation,
		gauge.size_height * gauge.direction,
		gauge.size_width,
		gauge.size_height,
		gauge.x,
		gauge.y,
		gauge.size_width,
		gauge.size_height
	);

	//霊夢のHPゲージ画像を表示
	ctx.drawImage(hp_gauge.img,
	0,
	hp_gauge.size_height * hp_gauge.direction,
	hp_gauge.size_width,
	hp_gauge.size_height,
	hp_gauge.x,
	hp_gauge.y,
	hp_gauge.size_width,
	hp_gauge.size_height
	);

	//霊夢のLEVELの十の位と一の位の数値を分離する
	level.ketasu = reimu.lv.toString().length;
	let ten = Math.floor((reimu.lv/10) % 10);
  	let one = (reimu.lv/1) % 10
	// console.log(`reimu.lv : ${reimu.lv}`);
	// console.log(`level.ketasu : ${level.ketasu}`);
	// console.log(`ten : ${ten}`);
	// console.log(`one : ${one}`);
	for (let i=0; i< level.ketasu; i++) {

		if (i === 0 && ten != 0) {
			//霊夢のLEVEL十の位数値を設定
			switch (ten) {
				case 0:
					level.animation = 0;
					break;
				case 1:
					level.animation = 1;
					break;
				case 2:
					level.animation = 2;
					break;
				case 3:
					level.animation = 3;
					break;
				case 4:
					level.animation = 4;
					break;
				case 5:
					level.animation = 5;
					break;
				case 6:
					level.animation = 6;
					break;
				case 7:
					level.animation = 7;
					break;
				case 8:
					level.animation = 8;
					break;
				case 9:
					level.animation = 9;
					break;
			}
		} else {
			//霊夢のLEVEL一の位数値を設定
			switch (one) {
				case 0:
					level.animation = 0;
					break;
				case 1:
					level.animation = 1;
					break;
				case 2:
					level.animation = 2;
					break;
				case 3:
					level.animation = 3;
					break;
				case 4:
					level.animation = 4;
					break;
				case 5:
					level.animation = 5;
					break;
				case 6:
					level.animation = 6;
					break;
				case 7:
					level.animation = 7;
					break;
				case 8:
					level.animation = 8;
					break;
				case 9:
					level.animation = 9;
					break;
			}
			//十の位がある時、一の位の表示位置を調整
			if (level.ketasu === 2) {
				//就寝時の時、位置調整
				if (reimu.actionpointFlg_sleep) {
					level.x = 32 * 19 + 38;
				} else {
					level.x = reimu.x + 70;
				}

			}
		}
		//霊夢のLEVEL画像を表示
		ctx.drawImage(level.img,
		level.size_width * level.animation,
		level.size_height * level.direction,
		level.size_width,
		level.size_height,
		level.x,
		level.y,
		level.size_width,
		level.size_height
		);
	}

	// ctx.fillStyle = '#FFFFFF';
	// ctx.fillRect(0, 0, 150, 37.5);
	// ctx.font = "30px Arial";
	// hp_gauge.text = "HP";
	// ctx.strokeText(hp_gauge.text, hp_gauge.x - 20, hp_gauge.y + 10);

	ctx.fillStyle = '#000';
	ctx.font = "14px 'ヒラギノ角ゴ Pro', 'Hiragino Kaku Gothic Pro', 'ＭＳ ゴシック', 'MS Gothic', sans-serif";

	//先代巫女のテキストを表示してしゃべる
	if (sendaimiko.textFlg) {
		//先代巫女テキスト表示位置調整
		sendaimikoText.x = sendaimiko.x;
		sendaimikoText.y = sendaimiko.y - 40;

		ctx.drawImage(sendaimikoText.img,
			0,
			0,
			sendaimikoText.size_width,
			sendaimikoText.size_height,
			sendaimikoText.x,
			sendaimikoText.y,
			sendaimikoText.size_width,
			sendaimikoText.size_height
		);

		if (sendaimiko.text_viewCount < 270) {
			if (sendaimiko.text_viewCount_1 === 0) {
				sendaimiko.text = "ああ。";
				sendaimiko.statusText = "ありがとう";
				ctx.fillText(sendaimiko.text, sendaimikoText.x + 20, sendaimikoText.y + 25);
				ctx.fillText(sendaimiko.statusText, sendaimikoText.x + 20, sendaimikoText.y + 40);
			} else if (sendaimiko.text_viewCount_1 === 1) {
				sendaimiko.text = "家の掃除は、";
				sendaimiko.statusText = "私がやっておくよ";
				ctx.fillText(sendaimiko.text, sendaimikoText.x + 10, sendaimikoText.y + 25);
				ctx.fillText(sendaimiko.statusText, sendaimikoText.x + 10, sendaimikoText.y + 40);
			}
			sendaimiko.text_viewCount++;
		} else {
			sendaimiko.text_viewCount = 0;
			if (sendaimiko.text_viewCount_1 === 1) {
				sendaimiko.text_viewCount_1 = 0;
				sendaimiko.textFlg = false;
				reimu.textFlg = true;
			} else {
				//先代巫女のコメント更新
				sendaimiko.text_viewCount_1 = 1;
				//霊夢のコメント更新
				reimu.text_viewCount_1 = 1;
			}
		}
	}

	//霊夢画像をクリック時、且つ霊夢が停止している時、テキストを表示してしゃべる
	if (reimu.textFlg && (reimu.move === 0) && (!sendaimiko.textFlg)) {

		//寝室のactionpointに入った時と霊夢テキスト表示位置調整
		if (reimu.actionpointFlg_sleep) {
			reimuText.x = 32 * 19;
			reimuText.y = 16 * 10;
		} else {
			reimuText.x = reimu.x;
			reimuText.y = reimu.y - 40;
		}

		ctx.drawImage(reimuText.img,
			0,
			0,
			reimuText.size_width,
			reimuText.size_height,
			reimuText.x,
			reimuText.y,
			reimuText.size_width,
			reimuText.size_height
		);

		// console.log(`時間： ${hh}時`);

		//寝室のactionpointに入った時と霊夢テキスト表示位置調整
		if (reimu.actionpointFlg_sleep) {
			reimu.text = "ZZZ‥‥";
			ctx.fillText(reimu.text, reimuText.x + 20, reimuText.y + 32);
		} else if (reimu.actionpointFlg_eat) {

			if (reimu.text_viewCount < 270) {
				if (reimu.text_viewCount_1 === 0) {
					reimu.text = "後で買い物に、";
					reimu.statusText = "行ってくるね";
				} else if (reimu.text_viewCount_1 === 1) {
					reimu.text = "ありがとう。";
					reimu.statusText = "お母さん！";
				}
				ctx.fillText(reimu.text, reimuText.x + 20, reimuText.y + 25);
				ctx.fillText(reimu.statusText, reimuText.x + 20, reimuText.y + 40);
				reimu.text_viewCount++;
			} else {
				reimu.text_viewCount = 0;
				reimu.textFlg = false;
				//先代巫女のテキスト表示
				if (reimu.text_viewCount_1 === 0) {
					sendaimiko.textFlg = true;
				} else {
					reimu.text_viewCount_1 = 0;
				}
			}
		} else if (reimu.actionpointFlg_break) {
			reimu.text = "はあ～‥‥";
			ctx.fillText(reimu.text, reimuText.x + 20, reimuText.y + 32);
		} else {
			// console.log(`reimu.textcount: ${reimu.textcount}`);
			if (reimu.actionpointFlg_training) {
				// Lv10に達するまで、経験値更新する
				if (reimu.lv < 10) {
					//経験値加算
					reimu.exp += 1;
					//霊夢の経験値またはLVアップ更新
					reimu_expOrLvUpDate();
					reimu.text = "修行中";
					reimu.statusText = `LV:${reimu.lv},経験値:${reimu.exp}`;
				} else {
					reimu.text = "これ以上、";
					reimu.statusText = "LVが上がらないわ";
				}
				// console.log("修行中");
				reimu.actionpointTextFlg = true;
				reimu.actionpointFlg_training = false;
				reimu.randomTextFlg = false;
				reimu.textcount = 0;
				reimu.textcount2 = 0;
			} else {
				if (reimu.textcount === 1) {
					let admin = php_text + 'さん';
					let text_length = 0;
					if (admin.length > 7) {
						text_length = admin.length;
					}
					if ((hh >= 21 && hh <= 23) || (hh >= 0 && hh <= 5)) {
						reimu.text = 'おやすみ♪';
					} else if (hh >= 6 && hh <= 11) {
						reimu.text = 'おはよう！';
					} else if (hh >= 12 && hh <= 17) {
						reimu.text = 'こんにちは';
					} else if (hh >= 18 && hh <= 20) {
						reimu.text = 'こんばんは';
					}
					ctx.fillText(reimu.text, reimuText.x + 20, reimuText.y + 25);
					ctx.fillText(admin, reimuText.x + 20 - text_length*1.5, reimuText.y + 40);

				} else if(reimu.textcount === 2) {
					reimu.text = '';
					reimuText.rnd = 1 + Math.floor(Math.random() * 7);
					xhr.open('POST', './db/hakureireimu.php');
					xhr.setRequestHeader('content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
					xhr.send( `id=${reimuText.rnd}` );
					xhr.onreadystatechange = function() {
						if(xhr.readyState === 4 && xhr.status === 200) {
							// console.log( xhr.responseText );
							reimu.text = xhr.responseText;
							// console.log(`reimu.text: ${reimu.text}`);
						}
					}
					reimu.textcount = 3;
					reimu.randomTextFlg =true;
				}

				if (reimu.randomTextFlg && reimu.textcount !== 1) {
					if ((reimu.textcount2 === 30 && reimu.text === '') || (reimu.text === 'ネット未接続です。')) {
						reimu.text = 'ネット未接続です。'
						ctx.fillText(reimu.text, reimuText.x + 5, reimuText.y + 30);
					} else {
						ctx.fillText(reimu.text, reimuText.x + 20, reimuText.y + 30);
						reimu.textcount2++;
					}
				}
			}

			if (reimu.actionpointTextFlg) {
				ctx.fillText(reimu.text, reimuText.x + 20, reimuText.y + 25);
				ctx.fillText(reimu.statusText, reimuText.x + 10, reimuText.y + 40);
			}

			//霊夢のしゃべり口(ランダム)
			reimu.animation = 1;
			if (reimu.direction === 0 || reimu.direction === 1) {
				let rnd_speak = Math.floor(Math.random() * 20);
				if (rnd_speak === 0) {
					reimu.speakCount++;
				}
				if ((reimu.speakCount > 0) && (reimu.speakCount < 4)) {
					reimu.animation = 4;
					reimu.speakCount++;
				} else {
					reimu.speakCount = 0;
					//霊夢の瞬き(ランダム)
					let rnd_mabataki = Math.floor(Math.random() * 200);
					if ((rnd_mabataki === 0) && (reimu.blinkCount === 0)) {
						// reimu.animation = 3;
						reimu.blinkCount++;
					}
					if ((reimu.blinkCount > 0) && (reimu.blinkCount < 4)) {
						reimu.animation = 3;
						reimu.blinkCount++;
					} else {
						reimu.blinkCount = 0;
					}
				}
			}
		}
	}

	// if (levelup.flg) {
	// 	//霊夢のLEVELUP画像を表示
	// 	ctx.drawImage(levelup.img,
	// 	levelup.size_width * levelup.animation,
	// 	levelup.size_height * levelup.direction,
	// 	levelup.size_width,
	// 	levelup.size_height,
	// 	levelup.x,
	// 	levelup.y,
	// 	levelup.size_width,
	// 	levelup.size_height
	// 	);
	// 	levelup.count++;
	// 	if (levelup.count === 90) {
	// 		levelup.flg = false;
	// 	}
	// } else {
	// 	levelup.count = 0;
	// }

	if (levelup.flg) {
		levelup.flg = false;
		//霊夢のLEVELUP画像位置を設定
		levelup.x = reimu.x;
		levelup.y = reimu.y - 32;
		//霊夢のLEVELUP画像を複製
		levelup_array.push(Object.assign( {}, levelup));
	}

	//複製した霊夢のLEVELUP画像に対してそれぞれ処理を実施
	levelup_array.forEach(element => {
		//霊夢のLEVELUP画像を表示
		ctx.drawImage(element.img,
		element.size_width * element.animation,
		element.size_height * element.direction,
		element.size_width,
		element.size_height,
		element.x,
		element.y,
		element.size_width,
		element.size_height
		);
		element.y -= 0.5;
		if (element.count === 90) {
			levelup_array.shift();
		} else {
			element.count++;
		}
	});

	if (expup.flg) {
		expup.flg = false;
		//霊夢のEXPUP画像位置を設定
		expup.x = reimu.x + 32;
		expup.y = reimu.y - 16;
		//霊夢のEXPUP画像を複製
		expup_array.push(Object.assign( {}, expup));
	}

	//複製した霊夢のEXPUP画像に対してそれぞれ処理を実施
	expup_array.forEach(element => {
		//霊夢のEXPUP画像を表示
		ctx.drawImage(element.img,
		element.size_width * element.animation,
		element.size_height * element.direction,
		element.size_width,
		element.size_height,
		element.x,
		element.y,
		element.size_width,
		element.size_height
		);
		element.y -= 0.5;
		if (element.count === 90) {
			expup_array.shift();
		} else {
			element.count++;
		}
	});

	// 桜のアニメーション開始
	cherryblossom_animation();

	if (weatherText.includes('雨')) {
		// 雨のアニメーション開始
		rain_animation();
	}

	//朝～夜の明るさを表示(9時～14時台は明るさは表示しない)
	if (hh >= 0 && hh <= 5) {
		//夜0時～5時台
		ctx.drawImage(map_night0, 0, 0);
	} else if (hh >= 6 && hh <= 8) {
		if ( (!weatherText.includes('雨')) && (!weatherText.includes('くもり'))) {
			//朝6時～8時台
			ctx.drawImage(map_morning6, 0, 0);
		} else {
			//朝6時～8時台(くもり)
			ctx.drawImage(map_morningCloud6, 0, 0);
		}
	} else if (hh >= 15 && hh <= 17) {
		if ((!weatherText.includes('雨')) && (!weatherText.includes('くもり'))) {
			//朝15時～17時台
			ctx.drawImage(map_afternoon15, 0, 0);
		} else {
			//朝15時～17時台(くもり)
			ctx.drawImage(map_afternoonCloud15, 0, 0);
		}
	} else if (hh >= 18 && hh <= 23) {
		//朝18時～23時台
		ctx.drawImage(map_night18, 0, 0);
	} else {
		//朝9時～14時台
		if ((!weatherText.includes('雨')) && (!weatherText.includes('くもり'))) {
			// console.log("晴れ");
		} else {
			// console.log("くもりか雨");
			//朝9時～14時台(くもり)
			ctx.drawImage(map_morningCloud6, 0, 0);
		}
	}

	if (reimu.actionpointFlg_trainingEffect) {

		//霊夢の攻撃ボタンによる攻撃がない特
		// if (!kougekibtn.flg) {
			//霊夢の修行エフェクト
			reimu_trainingEffectSoul();
		// }
	}

	//omikuzi.displayFlgがtrueの時、おみくじを表示する
	if (omikuzi.displayFlg) {
		//おみくじの種類(ランダム)
		if (omikuzi.count === 0) {
			omikuzi.rnd = Math.floor(Math.random() * 8);
			omikuzi.count = 1;
		}
		const _translateX = 640 + 192/2;
		const _translateY = 32 + 1036/2;

			ctx.save();
			ctx.translate( _translateX, _translateY);
			ctx.scale(omikuzi.scale, omikuzi.scale);
			ctx.translate( -1*_translateX, -1*_translateY);
			ctx.drawImage(omikuzi.img,
				omikuzi.size_width * omikuzi.rnd,
				0,
				omikuzi.size_width,
				omikuzi.size_height,
				omikuzi.x,
				omikuzi.y,
				omikuzi.size_width, //192
				omikuzi.size_height //1036
			);
			ctx.restore();
		if (omikuzi.scale <= 1) {
			omikuzi.scale += 0.05;
		}
	}

	if (cookingboard.flg) {
		// cookingboard.img.onload = () => {
			//クッキングボード表示
			ctx.drawImage(cookingboard.img, cookingboard.x, cookingboard.y);

			//クッキングボードの閉じるボタン画像を表示
			ctx.drawImage(cookingboard_close.img,
			cookingboard_close.size_width * cookingboard_close.animation,
			cookingboard_close.size_height * cookingboard_close.direction,
			cookingboard_close.size_width,
			cookingboard_close.size_height,
			cookingboard_close.x,
			cookingboard_close.y,
			cookingboard_close.size_width,
			cookingboard_close.size_height
			);

			//クッキングボードのサブタイトル画像を表示
			ctx.drawImage(cookingboard_subtitle.img,
			cookingboard_subtitle.size_width * cookingboard_subtitle.animation,
			cookingboard_subtitle.size_height * cookingboard_subtitle.direction,
			cookingboard_subtitle.size_width,
			cookingboard_subtitle.size_height,
			cookingboard_subtitle.x,
			cookingboard_subtitle.y,
			cookingboard_subtitle.size_width,
			cookingboard_subtitle.size_height
			);

			if (cooking_step1.flg) {
				//クッキングボードのサブタイトルの表示内容を変更
				cookingboard_subtitle.direction = 1;
				//皿表示
				ctx.drawImage(dish.img, 32*27, 16*13);
				if (dish_carrot.flg) {
					//皿の上の人参画像を表示
					ctx.drawImage(dish_carrot.img,
					dish_carrot.size_width * dish_carrot.animation,
					dish_carrot.size_height * dish_carrot.direction,
					dish_carrot.size_width,
					dish_carrot.size_height,
					dish_carrot.x,
					dish_carrot.y,
					dish_carrot.size_width,
					dish_carrot.size_height
					);
				}

				//まな板表示
				ctx.drawImage(manaita.img, 32*13, 16*20);
				if (carrot_back.flg) {
					//真っ二つした人参の下側を奥側に表示
					ctx.drawImage(carrot_back.img, 32*18, 16*18);
				}
				if (carrot_leaf.flg) {
					//人参の葉表示
					ctx.drawImage(carrot_leaf.img, 32*10, 16*19);
				}

				switch (carrot.animationNumber) {
					case 0:
						carrot.flg = true;
						carrot.animation = 0;
						break;
					case 1:
						carrot_leaf.flg = false;
						//包丁のあたり判定範囲を設定
						knifePosition(32*22+10, 16*22+15);
						break;
					case 2:
						carrot.animation = 1;
						carrot_up.flg = true;
						//包丁を非表示
						knife.flg = false;
						knife.count = 0;
						if (carrot.count === 90) {
							//アニメーション3へ移行
							carrot.animationNumber = 3;
							carrot.count = 0;
						} else {
							carrot.count++;
						}
						break;
					case 3:
						carrot.animation = 2;
						carrot_up.flg = false;
						//包丁のあたり判定範囲を設定
						knifePosition(32*17+17, 16*24+3);
						if (dish_carrot.flg) {
							carrot_back.flg = false;
						} else {
							carrot_back.flg = true;
						}
						break;
					case 4:
						carrot.animation = 3;
						//包丁のあたり判定範囲を設定
						knifePosition(32*18+5, 16*24+3);
						break;
					case 5:
						carrot.animation = 4;
						//包丁のあたり判定範囲を設定
						knifePosition(32*18+28, 16*24+3);
						break;
					case 6:
						carrot.animation = 5;
						//包丁のあたり判定範囲を設定
						knifePosition(32*19+20, 16*24+3);
						break;
					case 7:
						carrot.animation = 6;
						//包丁のあたり判定範囲を設定
						knifePosition(32*20+11, 16*24+3);
						break;
					case 8:
						carrot.animation = 7;
						//包丁のあたり判定範囲を設定
						knifePosition(32*21+3, 16*24+4);
						break;
					case 9:
						carrot.animation = 8;
						//包丁のあたり判定範囲を設定
						knifePosition(32*21+29, 16*24+5);
						break;
					case 10:
						carrot.animation = 9;
						//包丁のあたり判定範囲を設定
						knifePosition(32*22+22, 16*24+6);
						break;
					case 11:
						carrot.animation = 10;
						//包丁のあたり判定範囲を設定
						knifePosition(32*23+15, 16*24+7);
						break;
					case 12:
						carrot.animation = 11;
						//包丁のあたり判定範囲を設定
						knifePosition(32*24+7, 16*24+8);
						break;
					case 13:
						carrot.animation = 12;
						//包丁のあたり判定範囲を設定
						knifePosition(32*24+30, 16*24+9);
						break;
					case 14:
						carrot.animation = 13;
						//包丁のあたり判定範囲を設定
						knifePosition(32*25+18, 16*24+10);
						break;
					case 15:
						carrot.animation = 14;
						//包丁のあたり判定範囲を設定
						knifePosition(32*26+5, 16*24+11);
						break;
					case 16:
						carrot.animation = 15;
						//包丁のあたり判定範囲を設定
						knifePosition(32*26+21, 16*24+12);
						break;
					case 17:
						carrot.animation = 16;
						//包丁のあたり判定範囲を設定
						knifePosition(32*27+10, 16*24+12);
						break;
					case 18:
						carrot.animation = 17;
						//包丁のあたり判定範囲を設定
						knifePosition(32*27+29, 16*24+13);
						break;
					case 19:
						carrot.animation = 18;
						//包丁を非表示
						knife.flg = false;
						knife.count = 0;
						if (carrot.count === 90) {
							//アニメーション3へ移行
							carrot.animationNumber = 20;
							carrot.count = 0;
						} else {
							carrot.count++;
						}
						break;
					case 20:
						//2回目に切り終わった人参を皿に移す
						if (dish_carrot.animationNumber === 1) {
							dish_carrot.animation = 1;
							carrot.flg = false;
							cookingclear_title.flg = true;
						} //1回目に切り終わった人参を皿に移す
						 else {
							dish_carrot.flg = true;
							carrot.animation = 2;
							carrot.animationNumber = 3;
							dish_carrot.animationNumber = 1;
						}
						//包丁を非表示
						knife.flg = false;
						knife.count = 0;
						break;
				}
				if (carrot.flg) {
					//人参画像を表示
					ctx.drawImage(carrot.img,
					carrot.size_width * carrot.animation,
					carrot.size_height * carrot.direction,
					carrot.size_width,
					carrot.size_height,
					carrot.x,
					carrot.y,
					carrot.size_width,
					carrot.size_height
					);
				}

				if (carrot_up.flg) {
					//真っ二つにした人参の上側の画像を表示
					ctx.drawImage(carrot_up.img,
					carrot_up.size_width * carrot_up.animation,
					carrot_up.size_height * carrot_up.direction,
					carrot_up.size_width,
					carrot_up.size_height,
					carrot_up.x,
					carrot_up.y,
					carrot_up.size_width,
					carrot_up.size_height
					);
				}

				//包丁の表示・非表示のアニメーション
				if ((knife.count === 60) && (cooking_restnumberoftimes.number > 0)) {
					knife.flg = true;
					if (knife.count2 === 60) {
						knife.flg = false;
						knife.count = 0;
					} else {
						knife.count2++;
					}
				} else {
					knife.flg = false;
					knife.count++;
					knife.count2 = 0;
				}

				if (knife.flg) {
					//包丁の画像を表示
					ctx.drawImage(knife.img,
					knife.size_width * knife.animation,
					knife.size_height * knife.direction,
					knife.size_width,
					knife.size_height,
					knife.x,
					knife.y,
					knife.size_width,
					knife.size_height
					);
				}

				//包丁のタッチカウント表示
				ctx.drawImage(cooking_restcounter.img, 32*10, 16*10);

				// if (cooking_restnumberoftimes.count === 90) {
				// 	cooking_restnumberoftimes.number = 34;
				// 	cooking_restnumberoftimes.count = 91;
				// } else {
				// 	cooking_restnumberoftimes.count++;
				// }

				//包丁のタッチ数の十の位と一の位の数値を分離する
				cooking_restnumberoftimes.ketasu = cooking_restnumberoftimes.number.toString().length;
				let ten = Math.floor((cooking_restnumberoftimes.number/10) % 10);
				let one = (cooking_restnumberoftimes.number/1) % 10
				// console.log(`cooking_restnumberoftimes.number : ${cooking_restnumberoftimes.number}`);
				// console.log(`cooking_restnumberoftimes.ketasu : ${cooking_restnumberoftimes.ketasu}`);
				// console.log(`ten : ${ten}`);
				// console.log(`one : ${one}`);
				for (let i=0; i< cooking_restnumberoftimes.ketasu; i++) {

					if (i === 0 && ten != 0) {
						//包丁のタッチ数の十の位数値を設定
						switch (ten) {
							case 0:
								cooking_restnumberoftimes.animation = 0;
								break;
							case 1:
								cooking_restnumberoftimes.animation = 1;
								break;
							case 2:
								cooking_restnumberoftimes.animation = 2;
								break;
							case 3:
								cooking_restnumberoftimes.animation = 3;
								break;
							case 4:
								cooking_restnumberoftimes.animation = 4;
								break;
							case 5:
								cooking_restnumberoftimes.animation = 5;
								break;
							case 6:
								cooking_restnumberoftimes.animation = 6;
								break;
							case 7:
								cooking_restnumberoftimes.animation = 7;
								break;
							case 8:
								cooking_restnumberoftimes.animation = 8;
								break;
							case 9:
								cooking_restnumberoftimes.animation = 9;
								break;
						}
						//十の位の表示位置を調整
						cooking_restnumberoftimes.x = 32*12+12;
					} else {
						//包丁のタッチ数の一の位数値を設定
						switch (one) {
							case 0:
								cooking_restnumberoftimes.animation = 0;
								break;
							case 1:
								cooking_restnumberoftimes.animation = 1;
								break;
							case 2:
								cooking_restnumberoftimes.animation = 2;
								break;
							case 3:
								cooking_restnumberoftimes.animation = 3;
								break;
							case 4:
								cooking_restnumberoftimes.animation = 4;
								break;
							case 5:
								cooking_restnumberoftimes.animation = 5;
								break;
							case 6:
								cooking_restnumberoftimes.animation = 6;
								break;
							case 7:
								cooking_restnumberoftimes.animation = 7;
								break;
							case 8:
								cooking_restnumberoftimes.animation = 8;
								break;
							case 9:
								cooking_restnumberoftimes.animation = 9;
								break;
						}
						//一の位の表示位置を調整
						cooking_restnumberoftimes.x = 32*13+4;
					}
					//包丁のタッチ数を表示
					ctx.drawImage(cooking_restnumberoftimes.img,
					cooking_restnumberoftimes.size_width * cooking_restnumberoftimes.animation,
					cooking_restnumberoftimes.size_height * cooking_restnumberoftimes.direction,
					cooking_restnumberoftimes.size_width,
					cooking_restnumberoftimes.size_height,
					cooking_restnumberoftimes.x,
					cooking_restnumberoftimes.y,
					cooking_restnumberoftimes.size_width,
					cooking_restnumberoftimes.size_height
					);
				}

				if (cookingclear_title.flg) {
					//クッキングのクリアバーを表示
					ctx.drawImage(cookingclear_bar.img,
					cookingclear_bar.size_width * cookingclear_bar.animation,
					cookingclear_bar.size_height * cookingclear_bar.direction,
					cookingclear_bar.size_width,
					cookingclear_bar.size_height,
					cookingclear_bar.x,
					cookingclear_bar.y,
					cookingclear_bar.size_width,
					cookingclear_bar.size_height
					);

					//クッキングのクリアタイトルのアニメーション
					const _translateX = cookingclear_title.x + 32*18/2;
					const _translateY = cookingclear_title.y + 16*13/2;
					ctx.save();
					ctx.translate( _translateX, _translateY);
					ctx.scale(cookingclear_title.scale, cookingclear_title.scale);
					ctx.translate( -1*_translateX, -1*_translateY);
					//クッキングのクリア時のスターを表示
					ctx.drawImage(cookingclear_title.img,
					cookingclear_title.size_width * cookingclear_title.animation,
					cookingclear_title.size_height * cookingclear_title.direction,
					cookingclear_title.size_width,
					cookingclear_title.size_height,
					cookingclear_title.x,
					cookingclear_title.y,
					cookingclear_title.size_width,
					cookingclear_title.size_height
					);
					ctx.restore();
					if (cookingclear_title.scale <= 1) {
						cookingclear_title.scale += 0.05;
					} else {
						//クッキングのクリア時のスターを表示する
						cookingclear_title.countFlg = true;
					}

					if (cookingclear_title.countFlg) {
						//クッキングのクリア時のスター複製
						if (cooking_clearstar.count4 === 10) {
							cooking_clearstar.count4 = 0;
							cooking_clearstar_array.push(Object.assign( {}, cooking_clearstar));
						} else {
							cooking_clearstar.count4++;
						}

						cooking_clearstar_array.forEach(element => {

							element.rnd2 = Math.floor(Math.random()*25);
							if ((element.rnd2 === 0) && (element.count2 === 0)) {
								element.count2 = 1;
							}

							if (element.count2 === 1) {
								//クッキングのクリア時のスター
								if (element.count === 0) {
									element.rnd = (Math.floor(Math.random()*5))*0.2;
									element.x = ((Math.floor(Math.random()*12*32))+(32*15));
									element.y = ((Math.floor(Math.random()*3*16))+(16*12));
									element.count = 1;
								}
								const _translateX = element.x + 32*4/2;
								const _translateY = element.y + 16*7/2;
								ctx.save();
								ctx.translate( _translateX, _translateY);
								ctx.scale(element.scale, element.scale);
								ctx.translate( -1*_translateX, -1*_translateY);
								//クッキングのクリア時のスターを表示
								ctx.drawImage(element.img,
								element.size_width * element.animation,
								element.size_height * element.direction,
								element.size_width,
								element.size_height,
								element.x,
								element.y,
								element.size_width,
								element.size_height
								);
								ctx.restore();
								if ((element.count3 === 0) && (element.scale <= element.rnd)) {
									element.scale += 0.05;
									if (element.scale >= element.rnd) {
										element.count3 = 1;
									}
								} else if ((element.count3 === 1) && (element.scale > 0)) {
									element.scale -= 0.05;
									if (element.scale <= 0) {
										element.scale = 0;
										element.count = 0;
										element.count2 = 0;
										element.count3 = 0;
										cooking_clearstar_array.shift();
									}
								}
							}
						});
					}
				}

				if ((cooking_restnumberoftimes.number === 0) && !(((carrot.animationNumber === 19) || (carrot.animationNumber === 20)) && (dish_carrot.animationNumber === 1))) {
					//クッキングのゲームオーバー時タイトルを表示
					ctx.drawImage(cookinggameover_title.img,
					cookinggameover_title.size_width * cookinggameover_title.animation,
					cookinggameover_title.size_height * cookinggameover_title.direction,
					cookinggameover_title.size_width,
					cookinggameover_title.size_height,
					cookinggameover_title.x,
					cookinggameover_title.y,
					cookinggameover_title.size_width,
					cookinggameover_title.size_height
					);

					//クッキングのリトライを表示
					ctx.drawImage(cookingretry_title.img,
					cookingretry_title.size_width * cookingretry_title.animation,
					cookingretry_title.size_height * cookingretry_title.direction,
					cookingretry_title.size_width,
					cookingretry_title.size_height,
					cookingretry_title.x,
					cookingretry_title.y,
					cookingretry_title.size_width,
					cookingretry_title.size_height
					);
					cookingretry_title.flg = true;
				}
			} else {
				//クッキングボードのメニュー画像を表示
				ctx.drawImage(cookingboard_menu.img,
				cookingboard_menu.size_width * cookingboard_menu.animation,
				cookingboard_menu.size_height * cookingboard_menu.direction,
				cookingboard_menu.size_width,
				cookingboard_menu.size_height,
				cookingboard_menu.x,
				cookingboard_menu.y,
				cookingboard_menu.size_width,
				cookingboard_menu.size_height
				);

				//クッキングステップ1画像を表示
				ctx.drawImage(cooking_step1.img,
				cooking_step1.size_width * cooking_step1.animation,
				cooking_step1.size_height * cooking_step1.direction,
				cooking_step1.size_width,
				cooking_step1.size_height,
				cooking_step1.x,
				cooking_step1.y,
				cooking_step1.size_width,
				cooking_step1.size_height
				);
				if (cooking_step2.flg) {
					//押下可能画像表示
					cooking_step2.animation = 0;
				} else {
					//押下不可能画像表示
					cooking_step2.animation = 2;
				}
				//クッキングステップ2画像を表示
				ctx.drawImage(cooking_step2.img,
				cooking_step2.size_width * cooking_step2.animation,
				cooking_step2.size_height * cooking_step2.direction,
				cooking_step2.size_width,
				cooking_step2.size_height,
				cooking_step2.x,
				cooking_step2.y,
				cooking_step2.size_width,
				cooking_step2.size_height
				);
				if (cooking_step3.flg) {
					//押下可能画像表示
					cooking_step3.animation = 0;
				} else {
					//押下不可能画像表示
					cooking_step3.animation = 2;
				}
				//クッキングステップ3画像を表示
				ctx.drawImage(cooking_step3.img,
				cooking_step3.size_width * cooking_step3.animation,
				cooking_step3.size_height * cooking_step3.direction,
				cooking_step3.size_width,
				cooking_step3.size_height,
				cooking_step3.x,
				cooking_step3.y,
				cooking_step3.size_width,
				cooking_step3.size_height
				);
				// // onmouseoverイベントでカーソル画像を切り替える
				// cookingboard.img.onmouseover = () => {
				// // canvas.onmouseover = () => {
				// cookingboard.img.style.cursor = 'url(images/houchou.png), auto'; // カーソル画像のパスを指定
				// // canvas.style.cursor = 'url(images/houchou.png), auto'; // カーソル画像のパスを指定
				// };

				// // onmouseoutイベントでカーソル画像を元に戻す
				// cookingboard.img.onmouseout = () => {
				// // canvas.onmouseout = () => {
				// cookingboard.img.style.cursor = 'default'; // デフォルトのカーソルに戻す
				// // canvas.style.cursor = 'default'; // デフォルトのカーソルに戻す
				// };
			// };
			}
	}

	//ボタンの表示
	ctx.drawImage(btn_up.img,
		btn_size * btn_up.situation,
		0,
		btn_size,
		btn_size,
		115,
		10,
		btn_size,
		btn_size
	); //X座標:115～205, Y座標:10～100(画像サイズ:90×90)
	ctx.drawImage(btn_down.img,
		btn_size * btn_down.situation,
		0,
		btn_size,
		btn_size,
		115,
		150,
		btn_size,
		btn_size
	); //X座標:115～205, Y座標:150～240(画像サイズ:90×90)
	ctx.drawImage(btn_left.img,
		btn_size * btn_left.situation,
		0,
		btn_size,
		btn_size,
		5,
		80,
		btn_size,
		btn_size
	); //X座標:5～95, Y座標:80～170(画像サイズ:90×90)
	ctx.drawImage(btn_right.img,
		btn_size * btn_right.situation,
		0,
		btn_size,
		btn_size,
		225,
		80,
		btn_size,
		btn_size
	); //X座標:225～315, Y座標:80～170(画像サイズ:90×90)

	//攻撃ボタンの表示
	ctx.drawImage(kougekibtn.img,
		kougekibtn.size_width * kougekibtn.situation,
		0,
		kougekibtn.size_width,
		kougekibtn.size_height,
		kougekibtn.x,
		kougekibtn.y,
		kougekibtn.size_width,
		kougekibtn.size_height
	); //X座標:1312～1472, Y座標:587～752(画像サイズ:160×165)

	//SCOREゲージ画像表示
	ctx.drawImage(scoreboard, 32*7, 24);

	//SCOREの位の数値を分離する
	scorenumber.ketasu = reimu.score.toString().length;
	let score_onehundredthousand =  Math.floor((reimu.score/100000) % 10);
	let score_tenthousand =  Math.floor((reimu.score/10000) % 10);
	let score_thousand =  Math.floor((reimu.score/1000) % 10);
	let score_hundred =  Math.floor((reimu.score/100) % 10);
	let score_ten = Math.floor((reimu.score/10) % 10);
  	let score_one = (reimu.score/1) % 10;
	// console.log(`reimu.lv : ${reimu.lv}`);
	// console.log(`level.ketasu : ${level.ketasu}`);
	// console.log(`score_hundred : ${score_hundred}`);
	// console.log(`score_ten : ${score_ten}`);
	// console.log(`score_one : ${score_one}`);
	for (let i=0; i< scorenumber.ketasu; i++) {
		if (i === 0) {
			//SCORE一の位数値を設定
			scoreNumber (scorenumber, score_one);
			//位置調整
			scorenumber.x = 563;
		} else if (i === 1 && ((score_ten != 0 && (scorenumber.ketasu === 2)) || scorenumber.ketasu >= 3)) {
			//SCORE十の位数値を設定
			scoreNumber (scorenumber, score_ten);
			//位置調整
			scorenumber.x = 529;
		} else if (i === 2 &&  ((score_hundred != 0 && (scorenumber.ketasu === 3)) || scorenumber.ketasu >= 4)) {
			//SCORE百の位数値を設定
			scoreNumber (scorenumber, score_hundred);
			//位置調整
			scorenumber.x = 495;
		} else if (i === 3 &&  ((score_thousand != 0 && (scorenumber.ketasu === 4)) || scorenumber.ketasu >= 5)) {
			//SCORE千の位数値を設定
			scoreNumber (scorenumber, score_thousand);
			//位置調整
			scorenumber.x = 461;
		} else if (i === 4 &&  ((score_tenthousand != 0 && (scorenumber.ketasu === 5)) || scorenumber.ketasu >= 6)) {
			//SCORE万の位数値を設定
			scoreNumber (scorenumber, score_tenthousand);
			//位置調整
			scorenumber.x = 427;
		} else if (i === 5 &&  ((score_onehundredthousand != 0 && (scorenumber.ketasu === 6)) || scorenumber.ketasu >= 7)) {
			//SCORE10万の位数値を設定
			scoreNumber (scorenumber, score_onehundredthousand);
			//位置調整
			scorenumber.x = 393;
		}
		//SCORENUMBER画像を表示
		ctx.drawImage(scorenumber.img,
			scorenumber.size_width * scorenumber.animation,
			scorenumber.size_height * scorenumber.direction,
			scorenumber.size_width,
			scorenumber.size_height,
			scorenumber.x,
			scorenumber.y,
			scorenumber.size_width,
			scorenumber.size_height
		);
	}

	//BEST_SCOREゲージ画像表示
	ctx.drawImage(bestscoreboard, (32*14)+12, 0);

	//BEST_SCOREの位の数値を分離する
	best_scorenumber.ketasu = reimu.best_score.toString().length;
	let best_score_onehundredthousand =  Math.floor((reimu.best_score/100000) % 10);
	let best_score_tenthousand =  Math.floor((reimu.best_score/10000) % 10);
	let best_score_thousand =  Math.floor((reimu.best_score/1000) % 10);
	let best_score_hundred =  Math.floor((reimu.best_score/100) % 10);
	let best_score_ten = Math.floor((reimu.best_score/10) % 10);
  	let best_score_one = (reimu.best_score/1) % 10;

	for (let i=0; i< best_scorenumber.ketasu; i++) {
		if (i === 0) {
			//BEST_SCORE一の位数値を設定
			scoreNumber (best_scorenumber, best_score_one);
			//位置調整
			best_scorenumber.x = 673;
		} else if (i === 1 && ((best_score_ten != 0 && (best_scorenumber.ketasu === 2)) || best_scorenumber.ketasu >= 3)) {
			//BEST_SCORE十の位数値を設定
			scoreNumber (best_scorenumber, best_score_ten);
			//位置調整
			best_scorenumber.x = 657;
		} else if (i === 2 &&  ((best_score_hundred != 0 && (best_scorenumber.ketasu === 3)) || best_scorenumber.ketasu >= 4)) {
			//BEST_SCORE百の位数値を設定
			scoreNumber (best_scorenumber, best_score_hundred);
			//位置調整
			best_scorenumber.x = 641;
		} else if (i === 3 &&  ((best_score_thousand != 0 && (best_scorenumber.ketasu === 4)) || best_scorenumber.ketasu >= 5)) {
			//BEST_SCORE千の位数値を設定
			scoreNumber (best_scorenumber, best_score_thousand);
			//位置調整
			best_scorenumber.x = 625;
		} else if (i === 4 &&  ((best_score_tenthousand != 0 && (best_scorenumber.ketasu === 5)) || best_scorenumber.ketasu >= 6)) {
			//BEST_SCORE万の位数値を設定
			scoreNumber (best_scorenumber, best_score_tenthousand);
			//位置調整
			best_scorenumber.x = 609;
		} else if (i === 5 &&  ((best_score_onehundredthousand != 0 && (best_scorenumber.ketasu === 6)) || best_scorenumber.ketasu >= 7)) {
			//BEST_SCORE10万の位数値を設定
			scoreNumber (best_scorenumber, best_score_onehundredthousand);
			//位置調整
			best_scorenumber.x = 593;
		}
		//BEST_SCORENUMBER画像を表示
		ctx.drawImage(best_scorenumber.img,
			best_scorenumber.size_width * best_scorenumber.animation,
			best_scorenumber.size_height * best_scorenumber.direction,
			best_scorenumber.size_width,
			best_scorenumber.size_height,
			best_scorenumber.x,
			best_scorenumber.y,
			best_scorenumber.size_width,
			best_scorenumber.size_height
		);
	}

	//TOP_SCOREゲージ画像表示
	ctx.drawImage(topscoreboard, 32*7, 0);

	//TOP_SCOREの位の数値を分離する
	top_scorenumber.ketasu = reimu.top_score.toString().length;
	let top_score_onehundredthousand =  Math.floor((reimu.top_score/100000) % 10);
	let top_score_tenthousand =  Math.floor((reimu.top_score/10000) % 10);
	let top_score_thousand =  Math.floor((reimu.top_score/1000) % 10);
	let top_score_hundred =  Math.floor((reimu.top_score/100) % 10);
	let top_score_ten = Math.floor((reimu.top_score/10) % 10);
  	let top_score_one = (reimu.top_score/1) % 10;

	for (let i=0; i< top_scorenumber.ketasu; i++) {
		if (i === 0) {
			//BEST_SCORE一の位数値を設定
			scoreNumber (top_scorenumber, top_score_one);
			//位置調整
			top_scorenumber.x = 437;
		} else if (i === 1 && ((top_score_ten != 0 && (top_scorenumber.ketasu === 2)) || top_scorenumber.ketasu >= 3)) {
			//BEST_SCORE十の位数値を設定
			scoreNumber (top_scorenumber, top_score_ten);
			//位置調整
			top_scorenumber.x = 421;
		} else if (i === 2 &&  ((top_score_hundred != 0 && (top_scorenumber.ketasu === 3)) || top_scorenumber.ketasu >= 4)) {
			//BEST_SCORE百の位数値を設定
			scoreNumber (top_scorenumber, top_score_hundred);
			//位置調整
			top_scorenumber.x = 405;
		} else if (i === 3 &&  ((top_score_thousand != 0 && (top_scorenumber.ketasu === 4)) || top_scorenumber.ketasu >= 5)) {
			//BEST_SCORE千の位数値を設定
			scoreNumber (top_scorenumber, top_score_thousand);
			//位置調整
			top_scorenumber.x = 389;
		} else if (i === 4 &&  ((top_score_tenthousand != 0 && (top_scorenumber.ketasu === 5)) || top_scorenumber.ketasu >= 6)) {
			//BEST_SCORE万の位数値を設定
			scoreNumber (top_scorenumber, top_score_tenthousand);
			//位置調整
			top_scorenumber.x = 373;
		} else if (i === 5 &&  ((top_score_onehundredthousand != 0 && (top_scorenumber.ketasu === 6)) || top_scorenumber.ketasu >= 7)) {
			//BEST_SCORE10万の位数値を設定
			scoreNumber (top_scorenumber, top_score_onehundredthousand);
			//位置調整
			top_scorenumber.x = 357;
		}
		//TOP_SCORENUMBER画像を表示
		ctx.drawImage(top_scorenumber.img,
			top_scorenumber.size_width * top_scorenumber.animation,
			top_scorenumber.size_height * top_scorenumber.direction,
			top_scorenumber.size_width,
			top_scorenumber.size_height,
			top_scorenumber.x,
			top_scorenumber.y,
			top_scorenumber.size_width,
			top_scorenumber.size_height
		);
	}

	//main関数の繰り返し制御
	requestAnimationFrame(main);
	// requestAnimationFrame(main()); // main()の()があるとエラーになる
}

//ページと依存している全てのデータが読み込まれたら、メインループ開始
canvas.addEventListener('load', main(), false);
// canvas.addEventListener('load', main, false); // ()なしのmainだとエラーになる

//キーボードが押された時に呼び出される関数
function keydownfunc(event) {
	// console.log("keydownfunc");
	let key_code = event.keyCode;
	if (key_code === 37) key.left = true;
	else if (key_code === 38) key.up = true;
	else if (key_code === 39) key.right = true;
	else if (key_code === 40) key.down = true;
	event.preventDefault();
}

//キーボードが放された時に呼び出される関数
function keyupfunc(event) {
	// console.log("keyupfunc");
	let key_code = event.keyCode;
	if (key_code === 37) key.left = false;
	else if (key_code === 38) key.up = false;
	else if (key_code === 39) key.right = false;
	else if (key_code === 40) key.down = false;
}

//マウス操作でブラウザ画面の上にカーソルが通った時に呼び出される関数
function mousemovefunc(event) {
	//おみくじ箱の上にマウスカーソルが来た時、おみくじ箱を拡大する
	if ((event.offsetX > 320 && 384 > event.offsetX) && (event.offsetY > 544 && 608 > event.offsetY)) {
		// console.log(`event.offsetX: ${event.offsetX}, event.offsetY: ${event.offsetY}`);
		omikuzibako.mouseoverFlg = true;
	} else {
		omikuzibako.mouseoverFlg = false;
	}
	// //クッキングボード
	// if ((event.offsetX > 32*34+24 && 32*35+24 > event.offsetX) && (event.offsetY > 16*10+8 && 16*12+7 > event.offsetY)) {
	// 	canvas.onmouseover = () => {
	// 		console.log("マウスカーソル変更");
	// 		canvas.style.cursor = 'url(images/houchou.png), auto'; // カーソル画像のパスを指定
	// 	};
	// } else {
	// 	canvas.onmouseout = () => {
	// 		console.log("マウスカーソルデフォルト");
	// 		canvas.style.cursor = 'default'; // デフォルトのカーソルに戻す
	// 	};
	// }
	//クッキングボードの閉じるボタンの上にカーソルがある時、大きさと色を変える
	if ((event.offsetX > 32*34+24 && 32*35+24 > event.offsetX) && (event.offsetY > 16*10+8 && 16*12+8 > event.offsetY)) {
		cookingboard_close.animation = 1;
	} else {
		cookingboard_close.animation = 0;
	}
	//クッキングステップ1の上にカーソルがある時、大きさと色を変える
	if ((event.offsetX > 32*10+19 && 32*18+18 > event.offsetX) && (event.offsetY > 16*16+11 && 16*32+10 > event.offsetY)) {
		cooking_step1.animation = 1;
	} else {
		cooking_step1.animation = 0;
	}
	//クッキングステップ2の上にカーソルがある時、大きさと色を変える
	if ((event.offsetX > 32*19+1 && 32*27 > event.offsetX) && (event.offsetY > 16*16+11 && 16*32+10 > event.offsetY)) {
		cooking_step2.animation = 1;
	} else {
		cooking_step2.animation = 0;
	}
	//クッキングステップ3の上にカーソルがある時、大きさと色を変える
	if ((event.offsetX > 32*27+14 && 32*35+13 > event.offsetX) && (event.offsetY > 16*16+11 && 16*32+10 > event.offsetY)) {
		cooking_step3.animation = 1;
	} else {
		cooking_step3.animation = 0;
	}
	//クッキングステップ1のリトライボタンの上にカーソルがある時、大きさと色を変える
	if (cookingretry_title.flg && (event.offsetX > 32*20 && 32*27 > event.offsetX) && (event.offsetY > 16*23 && 16*27 > event.offsetY)) {
		cookingretry_title.animation = 1;
	} else {
		cookingretry_title.animation = 0;
	}
}

//マウス操作でブラウザ画面をクリックした時に呼び出される関数
function clickfunc(event) {
	//霊夢画像の幅、高さまで含めた末端の座標位置
	// console.log("clickfunc");
	// let reimu_endx = reimu.x + reimu.size_width;
	// let reimu_endy = reimu.y + reimu.size_height;
	// console.log("offsetX: " + event.offsetX);
	// console.log("reimu.x: " + reimu.x);
	// console.log("reimu_endx: " + reimu_endx);
	// console.log("offsetY: " + event.offsetY);
	// console.log("reimu.y: " + reimu.y);
	// console.log("reimu_endy: " + reimu_endy);

	//霊夢画像をタッチした時、テキストを表示する
	// if ((event.offsetX > reimu.x && reimu_endx > event.offsetX) && (event.offsetY > reimu.y && reimu_endy > event.offsetY)) {
	if ((event.offsetX > reimu.text_actionRange_start_x && reimu.text_actionRange_end_x > event.offsetX) &&
		(event.offsetY > reimu.text_actionRange_start_y && reimu.text_actionRange_end_y > event.offsetY)) {
			//霊夢がactionpoint(台所)に移動している時、クッキングボード実行
			if (reimu.actionpointFlg_cooking) {
				//クッキングボード表示
				cookingboard.flgCount = 0;
				cookingboard.flg = true;
			}

			//先代のテキストフラグがfalseの時は、霊夢のテキストフラグをtrueにする
			if (!sendaimiko.textFlg) {
				reimu.textFlg = true;
				//SQLデータからテキストを取得するフラグ
				if (reimu.textcount === 3) {
					reimu.textcount = 2;
				} else {
					reimu.textcount++;
				}
			}
	} else {
		reimu.textFlg = false;
		sendaimiko.textFlg = false;
		//SQLデータからテキストを取得する処理の初期化
		reimu.textcount = 0;
		//テキスト表示時間を初期化
		reimu.text_viewCount = 0;
		reimu.text_viewCount_1 = 0;
		sendaimiko.text_viewCount = 0;
		sendaimiko.text_viewCount_1 = 0;
	}
	reimu.textcount2 = 0;
	//霊夢がactionpoint(南庭)に移動し、霊夢をタッチした時、修行モーション実行
	if ((event.offsetX > 672 && 787 > event.offsetX) && (event.offsetY > 528 && 661 > event.offsetY) && (reimu.x === 672 && reimu.y === 528)) {
		reimu.actionpointFlg_training = true;
	} else {
		reimu.actionpointFlg_training = false;
		reimu.actionpointTextFlg = false;
	}

	//おみくじ箱をタッチした時、おみくじを表示する(X座標:640px, Y座標:32px, サイズ:px)(X座標:320px, Y座標:544px, サイズ:64px)
	if ((event.offsetX > 320 && 384 > event.offsetX) && (event.offsetY > 544 && 608 > event.offsetY)) {
		omikuzi.displayFlg = true;
	} else {
		//おみくじを非表示にする
		omikuzi.displayFlg = false;
	}
	//おみくじの表示をリセット
	omikuzi.count = 0;
	omikuzi.scale = 0;

	//クッキングのステップ１の包丁で人参カット制御
	// _cutCarrot(event.offsetX, event.offsetY);
}

//マウス操作でブラウザ画面をクリックした時に呼び出される関数
function mousedownfunc(event) {
	// console.log("mousedownfunc");
	// console.log("押しています")
	// console.log(`event.offsetX: ${event.offsetX}, event.offsetY: ${event.offsetY}`)
	//_applyToDPadメソッドを呼び出す
	_applyToDPad( event.offsetX, event.offsetY );
	//攻撃ボタン制御
	_kougekibtn(event.offsetX, event.offsetY);
	// //クッキングのステップ１の包丁で人参カット制御
	// _cutCarrot(event.offsetX, event.offsetY);
	// //クッキングボタン制御
	// _cookingbtn(event.offsetX, event.offsetY);
}

//マウス操作でブラウザ画面を放した時に呼び出される関数
function mouseupfunc(event) {
	// console.log("mouseupfunc");
	// console.log("放しています")
	//ボタンを初期化
	btn_up.situation = 0;
	btn_down.situation = 0;
	btn_left.situation = 0;
	btn_right.situation = 0;
	arrow = {
		up: false,
		down: false,
		left: false,
		right: false
	};
	kougekibtn.situation = 0;
}

// //マウスが対象のブラウザ画面上にある時に呼び出される関数
// function mouseoverfunc(event) {
// 	console.log("mouseoverfunc");
// 	//クッキングボード
// 	if ((event.offsetX > 32*34+24 && 32*35+24 > event.offsetX) && (event.offsetY > 16*10+8 && 16*12+7 > event.offsetY)) {
// 		canvas.onmouseover = () => {
// 			canvas.style.cursor = 'url(images/houchou.png), auto'; // カーソル画像のパスを指定
// 		};
// 	}
// }

// //マウスが対象のブラウザ画面上を通り過ぎた時に呼び出される関数
// function mouseoutfunc(event) {
// 	console.log("mouseoutfunc");
// 	//クッキングボード
// 	if ((event.offsetX > 32*34+24 && 32*35+24 > event.offsetX) && (event.offsetY > 16*10+8 && 16*12+7 > event.offsetY)) {
// 		canvas.onmouseout = () => {
// 			canvas.style.cursor = 'default'; // デフォルトのカーソルに戻す
// 		};
// 	}
// }

//操作で画面をタッチした時に呼び出される関数
//(マウス、タッチスクリーン(スマホなど)、ペンなどのさまざまな入力を統合するべく策定されたDOMイベント)
function pointerdownfunc(event) {
	if (cookingboard.flg) {
		//クッキングのステップ１の包丁で人参カット制御
		_cutCarrot(event.offsetX, event.offsetY);

		//クッキングボタン制御
		_cookingbtn(event.offsetX, event.offsetY);
	}
}

//操作で画面を放した時に呼び出される関数
//(マウス、タッチスクリーン(スマホなど)、ペンなどのさまざまな入力を統合するべく策定されたDOMイベント)
function pointerupfunc(event) {

}

//スマホ操作で画面をタッチした時に呼び出される関数
function touchstartfunc(event) {
	event.stopPropagation();    //親要素へ伝播しなければpreventDefault()も発生しない
	//デフォルトのイベントを発生させない
	// event.preventDefault();
	// console.log("タッチしています")
	// updateEventname('touchstart');
	// updateXY(event);
	// console.log(`event.changedTouches[0].pageX;: ${event.changedTouches[0].pageX}, event.changedTouches[0].pageY: ${event.changedTouches[0].pageY}`)

	//タッチされた場所などの情報を取得
	const _touches = event.changedTouches[0];
	//ターゲット（今回はcanvas）のサイズ、ブラウザで表示されている部分の左上から見てどこにあるか、などの情報を取得
	const _rect = _touches.target.getBoundingClientRect();
	//タッチされた場所を計算
	const _fingerPosition = {
		x: ( _touches.clientX - _rect.left ) / _rect.width * canvas.width,
		y: ( _touches.clientY - _rect.top ) / _rect.height * canvas.height
	};

	// console.log(`_fingerPosition: ${_fingerPosition.x}, _fingerPosition: ${_fingerPosition.y}`)

	//_applyToDPadメソッドを呼び出す
	_applyToDPad( _fingerPosition.x, _fingerPosition.y);
	//攻撃ボタン制御
	_kougekibtn(_fingerPosition.x, _fingerPosition.y);
	//クッキングボタン制御
	// _cookingbtn( _fingerPosition.x, _fingerPosition.y);
}

//スマホ操作で画面を指で動かしている時に呼び出される関数
function touchmovefunc(event) {
	//スマホ操作で画面をタッチした時と同じ動作にする
	touchstartfunc(event);
}

//スマホ操作で操作がキャンセルされた時に呼び出される関数
function touchcancelfunc(event) {
	//デフォルトのイベントを発生させない
	touchendfunc(event);
}

//スマホ操作で画面を放した時に呼び出される関数
function touchendfunc(event) {
	//デフォルトのイベントを発生させない
	// event.preventDefault();
	// console.log("タッチを放しています")

	//ボタンを初期化
	btn_up.situation = 0;
	btn_down.situation = 0;
	btn_left.situation = 0;
	btn_right.situation = 0;
	arrow = {
		up: false,
		down: false,
		left: false,
		right: false
	};
	kougekibtn.situation = 0;
}

/**
* D-Padに反映させる
*
* 引数
* fingerPositionX: 指が触れている部分のX座標
* fingerPositionY: 指が触れている部分のY座標
*/
function _applyToDPad( fingerPositionX, fingerPositionY) {
	//画像を切り替える
	// this.frame = 1;

	//ボタンを初期化
	arrow = {
		up: false,
		down: false,
		left: false,
		right: false
	};
	//上ボタンが押されたとき、arrow.upをtrueにする //X座標:115～205, Y座標:10～100(画像サイズ:90×90)
	if ( (fingerPositionX > 115 && fingerPositionX < 205) && (fingerPositionY > 10 && fingerPositionY < 100)) {
		btn_up.situation = 1;
		arrow.up = true;
		// this.rotate = 0;
	}
	//下ボタンが押されたとき、arrow.downをtrueする //X座標:115～205, Y座標:150～240(画像サイズ:90×90)
	else if ( (fingerPositionX > 115 && fingerPositionX < 205) && (fingerPositionY > 150 && fingerPositionY < 240) ) {
		btn_down.situation = 1;
		arrow.down = true;
		// this.rotate = 180;
	}
	//左ボタンが押されたとき、arrow.leftをtrueにする //X座標:5～95, Y座標:80～170(画像サイズ:90×90)
	else if ( (fingerPositionX > 5 && fingerPositionX < 95) && (fingerPositionY > 80 && fingerPositionY < 170) ) {
		btn_left.situation = 1;
		arrow.left = true;
		// this.rotate = 270;
	}
	//右ボタンが押されたとき、arrow.rightをtrueにする //X座標:225～315, Y座標:80～170(画像サイズ:90×90)
	else if ( (fingerPositionX > 225 && fingerPositionX < 315) && (fingerPositionY > 80 && fingerPositionY < 170) ) {
		btn_right.situation = 1;
		arrow.right = true;
		// this.rotate = 90;
	}
} //_applyToDPad() 終了

/**
 * 攻撃ボタンを押した時の処理
 *
* 引数
* fingerPositionX: 指が触れている部分のX座標
* fingerPositionY: 指が触れている部分のY座標
 */
function _kougekibtn( fingerPositionX, fingerPositionY) {
	//攻撃ボタンが押されたとき、押した画像に変更しをtrueにする //X座標:(32*41)～(32*46), Y座標:(16*35)～(16*45)(画像サイズ:160×165)
	if ( (fingerPositionX > (32*41) && fingerPositionX < (32*46)) && (fingerPositionY > (16*35) && fingerPositionY < (16*45))) {
		kougekibtn.situation = 1;
		kougekibtn.flg = true;
	}
}

/**
 * クッキングボタンを押した時の処理
 *
* 引数
* fingerPositionX: 指が触れている部分のX座標
* fingerPositionY: 指が触れている部分のY座標
 */
function _cookingbtn( fingerPositionX, fingerPositionY) {
	//クッキングボードの閉じるボタン押下でクッキングボードを非表示にする
	if ((fingerPositionX > 32*34+22 && 32*35+26 > fingerPositionX) && (fingerPositionY > 16*10+6 && 16*12+10 > fingerPositionY)) {
		//クッキングボード初期化
		cookingboardIni();
		//クッキングのステップ1パラメータ初期化
		cooking_step1Ini();
	}

	//リトライボタン押下後、初期画面表示
	if (cookingretry_title.flg && (event.offsetX > 32*20 && 32*27 > event.offsetX) && (event.offsetY > 16*23 && 16*27 > event.offsetY)) {
		//クッキングのステップ1パラメータ初期化
		cooking_step1Ini();
	}

	//クッキングボード内のステップ１ボタン押下時、料理ゲームステップ１をスタートする(cooking_step1.flg = true)
	if (!cooking_step1.flg && (fingerPositionX > 32*10+7 && 32*18+30 > fingerPositionX) && (fingerPositionY > 16*15+31 && 16*33+6 > fingerPositionY)) {
		cooking_step1.flg = true;
	}
}

/**
 * クッキングのステップ1、包丁で人参をカットする時の処理
 *
* 引数
* fingerPositionX: 指が触れている部分のX座標
* fingerPositionY: 指が触れている部分のY座標
 */
function _cutCarrot( fingerPositionX, fingerPositionY) {
	//クッキングボード内で包丁をタッチした回数をカウントする
	if (cooking_step1.flg && (fingerPositionX > cookingboard.start_x && cookingboard.end_x > fingerPositionX) && (fingerPositionY > cookingboard.start_y && cookingboard.end_y > fingerPositionY)) {
		if (cooking_restnumberoftimes.number > 0) {
			cooking_restnumberoftimes.number--;
		}
		//包丁をタッチした時、人参を切るアニメーションに変更する)
		if (knife.flg && (fingerPositionX > knife.start_x && knife.end_x > fingerPositionX) && (fingerPositionY > knife.start_y && knife.end_y > fingerPositionY)) {
			if (carrot.animationNumber < 20) {
				carrot.animationNumber++;
			}
			//包丁のアニメーション初期化
			knife.count = 0;
			knife.count2 = 0;
			knife.flg = false;
		}
	}
}

function enemies_appearancePosition() {
	//敵出現位置(ランダム)
	let rnd = Math.floor(Math.random() * 5);
	switch (rnd) {
		case 0:
			enemy_01.x = 13 * 32;
			enemy_01.y = 21 * 16;
			break;
		case 1:
			enemy_01.x = 4 * 32;
			enemy_01.y = 24 * 16;
			break;
		case 2:
			enemy_01.x = 11 * 32;
			enemy_01.y = 31 * 16;
			break;
		case 3:
			enemy_01.x = 15 * 32;
			enemy_01.y = 13 * 16;
			break;
		case 4:
			enemy_01.x = 22 * 32;
			enemy_01.y = 20 * 16;
			break;
	}
	enemy_01.houkouChange = 0;
	enemy_01.houkouChangeFlg = false;
	enemy_01.houkouChangeFlgCount = 0;
	enemy_01.houkouChangeFlgCount2 = 0;
	enemy_01.move = 0;
	enemy_01.flg = true;
	enemy_01.count = 0;
	// enemy_01.houkou = '';
}

function enemiesDanmaku_appearancePosition() {
	//敵01の弾幕初期値
	enemy01_danmaku.houkou = enemy_01.houkou;
	if (enemy01_danmaku.houkou === 'left') {
		enemy01_danmaku.x = enemy_01.x + (32*0);
		enemy01_danmaku.y = enemy_01.y + (16*1);
	} else if (enemy01_danmaku.houkou === 'down') {
		enemy01_danmaku.x = enemy_01.x + (32*0);
		enemy01_danmaku.y = enemy_01.y + (16*2);
	} else if (enemy01_danmaku.houkou === 'up') {
		enemy01_danmaku.x = enemy_01.x + (32*1);
		enemy01_danmaku.y = enemy_01.y + (16*1);
	} else if (enemy01_danmaku.houkou === 'right') {
		enemy01_danmaku.x = enemy_01.x + (32*1);
		enemy01_danmaku.y = enemy_01.y + (16*2);
	}
}

//アカウント全体でのトップスコアを取得
function top_score_select () {
	xhr3.open('POST', './db/characters_status_top_score_select.php');
	xhr3.setRequestHeader('content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
	xhr3.send();
	xhr3.onreadystatechange = function() {
		if(xhr3.readyState === 4 && xhr3.status === 200) {
			var ar=(JSON.parse(xhr3.responseText ||"null"));
			// console.log("キャラクターのトップスコアを取得しました");
			reimu.top_score = ar['top_score'];
		}
	}
}

//霊夢のスコアとベストスコア更新
function reimu_scoreUpdate () {
	xhr4.open('POST', './db/characters_status_scoreUpdate.php');
	xhr4.setRequestHeader('content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
	// console.log("スコアとベストスコア更新");
	xhr4.send( `user_id=${php_user_id}&score=${reimu.score}&best_score=${reimu.best_score}`);
	xhr4.onreadystatechange = function() {
		if(xhr4.readyState === 4 && xhr4.status === 200) {
			// console.log("スコアとベストスコアの更新が完了しました");
		}
	}
}

//霊夢のHP更新
function reimu_hpUpdate () {
	xhr.open('POST', './db/characters_status_hpUpdate.php');
	xhr.setRequestHeader('content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
	// console.log("HP更新");
	xhr.send( `user_id=${php_user_id}&hp=${reimu.hp}`);
	// xhr.send( `user_id=${php_user_id}&lv=${reimu.lv}&exp=${reimu.exp}&max_hp=${reimu.max_hp}&hp=${reimu.hp}
	// 	&max_mp=${reimu.max_mp}&mp=${reimu.mp}&str=${reimu.str}&vit=${reimu.vit}&agi=${reimu.agi}&dex=${reimu.dex}`);
	xhr.onreadystatechange = function() {
		if(xhr.readyState === 4 && xhr.status === 200) {
			// console.log("ステータスの保存が完了しました");
		}
	}
}

//霊夢の経験値またはLVアップ更新
function reimu_expOrLvUpDate() {
	//キャラクターの次のレベルのステータス情報をmysqlから取得する
	xhr2.open('POST', './db/characters_parameters_select.php');
	xhr2.setRequestHeader('content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
	xhr2.send(`character_name=${reimu.name}&lv=${reimu.nextLv}`);
	xhr2.onreadystatechange = function() {
		if(xhr2.readyState === 4 && xhr2.status === 200) {
			let ar=(JSON.parse(xhr2.responseText ||"null"));
			// console.log("次のレベルのステータスを取得しました");
			reimu.nextExp = ar['exp'];
			reimu.nextHp = ar['hp'];
			reimu.nextMp = ar['mp'];
			reimu.nextStr = ar['str'];
			reimu.nextVit = ar['vit'];
			reimu.nextAgi = ar['agi'];
			reimu.nextDex = ar['dex'];
		}
	}

	// console.log(`reimu.exp: ${reimu.exp}`);
	// console.log(`reimu.nextExp: ${reimu.nextExp}`);
	// キャラクターのステータス情報をmysqlへ保存する
	xhr.open('POST', './db/characters_status_update.php');
	xhr.setRequestHeader('content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
	if (reimu.exp >= reimu.nextExp) {
		// console.log("経験値が次の経験値を上回った");
		reimu.exp = reimu.exp - reimu.nextExp;
		reimu.lv = reimu.nextLv;
		reimu.max_hp = reimu.nextHp;
		reimu.hp = reimu.nextHp;
		reimu.max_mp = reimu.nextMp;
		reimu.mp = reimu.nextMp;
		reimu.str = reimu.nextStr;
		reimu.vit = reimu.nextVit;
		reimu.agi = reimu.nextAgi;
		reimu.dex = reimu.nextDex;
		xhr.send( `user_id=${php_user_id}&lv=${reimu.nextLv}&exp=${reimu.exp}&max_hp=${reimu.nextHp}&hp=${reimu.nextHp}
			&max_mp=${reimu.nextMp}&mp=${reimu.nextMp}&str=${reimu.nextStr}&vit=${reimu.nextVit}&agi=${reimu.nextAgi}&dex=${reimu.nextDex}`);
		reimu.nextLv = reimu.lv + 1;
		expup.flg = true;
		levelup.flg = true;
	} else {
		// console.log("経験値更新");
		xhr.send( `user_id=${php_user_id}&lv=${reimu.lv}&exp=${reimu.exp}&max_hp=${reimu.max_hp}&hp=${reimu.hp}
			&max_mp=${reimu.max_mp}&mp=${reimu.mp}&str=${reimu.str}&vit=${reimu.vit}&agi=${reimu.agi}&dex=${reimu.dex}`);
		expup.flg = true;
	}
	xhr.onreadystatechange = function() {
		if(xhr.readyState === 4 && xhr.status === 200) {
			// console.log("ステータスの保存が完了しました");
		}
	}
}

/**
 * 霊夢の修行時のエフェクト
 */
function reimu_trainingEffectSoul () {
		reimu_training_effect_soul.rnd = Math.floor(Math.random() * 12);
		if (reimu_training_effect_soul.rnd === 0) {
			reimu_training_effect_soul.x = 690 + (Math.floor(Math.random() * 78));
			//雨複製
			reimu_training_effect_soul_array.push(Object.assign( {}, reimu_training_effect_soul));
		}
		reimu_training_effect_soul_array.forEach((element, i) => {
			if ((element.y <= 16*41) && (element.y >= 16*39)) {
				// if (reimu_training_effect_soul.flg && (reimu_training_effect_soul.y <= 16*41) && (reimu_training_effect_soul.y >= 16*39)) {
				// アルファ値を設定 (例: 半透明)
				ctx.save();
				if (element.y === 16*41) {
					element.count = 0;
				} else if (element.y <= 16*40) {
					if (element.count3 === 4) {
						if (element.count > 0) {
							element.count -= 0.1;
							element.count = Math.floor(element.count * 10) / 10;
							// console.log(`reimu_training_effect_soul.count: ${reimu_training_effect_soul.count}`);
						}
						element.count3 = 0;
					} else {
						element.count3++;
					}
				} else {
					if (element.count2 === 4) {
						if (element.y > 16*39) {
							element.count += 0.1;
						}
						element.count2 = 0;
					} else {
						element.count2++;
					}
				}
				ctx.globalAlpha = element.count;
				ctx.drawImage(element.img, element.x, element.y);
				ctx.restore();
				//霊夢修行エフェクト魂画像を表示
				element.y -= 0.5;
			} else {
				// reimu_training_effect_soul.y = 16*41;
				reimu_training_effect_soul_array.splice(i, 1);
			}
		});

		//霊夢修行エフェクト画像表示
		ctx.drawImage(reimu_training_effect, 32*21, 16*37);
}

//改行させるためのファンクション
// function fillTextLine (context, text, x, y) {
// 	var textList = text.split('\n');//\nで分割して配列にします。
// 	var lineHeight = context.measureText("あ").width;// あ　はフォントのサイズを取得するのに利用しているだけです。
// 	textList.forEach(function(text, i) {//配列を順番に読み出して、y（高さ）を計算しながら描画していきます。
// 	  context.fillText(text, x, y+lineHeight*i);
// 	});
// };

/**
 * スコアの位を入力する処理
 *
 */

function scoreNumber (object, rank) {
				//SCORE一の位数値を設定
			switch (rank) {
				case 0:
					object.animation = 0;
					break;
				case 1:
					object.animation = 1;
					break;
				case 2:
					object.animation = 2;
					break;
				case 3:
					object.animation = 3;
					break;
				case 4:
					object.animation = 4;
					break;
				case 5:
					object.animation = 5;
					break;
				case 6:
					object.animation = 6;
					break;
				case 7:
					object.animation = 7;
					break;
				case 8:
					object.animation = 8;
					break;
				case 9:
					object.animation = 9;
					break;
			}
}

/**
 * 包丁のあたり判定範囲を設定
 *
 */
function knifePosition (x, y) {
	knife.x = x;
	knife.y = y;
	knife.start_x =  x;
	knife.end_x = x + (32+14);
	knife.start_y =  y;
	knife.end_y = y + (16*2+2);
}

/**
 * クッキングボードパラメータ初期化※cookingboardIniメソッドを使用する場合、cooking_step1Iniメソッドと併用して使用する必要がある
 *
 */
function cookingboardIni () {
	cookingboard.flgCount = 31;
	cookingboard.flg = false;
	cooking_step1.flg = false;
}

/**
 * クッキングのステップ1パラメータ初期化
 *
 */
function cooking_step1Ini () {
	carrot.animationNumber = 0;
	carrot_leaf.flg = true;
	carrot_up.flg = false;
	carrot_back.flg = false;
	dish_carrot.flg = false;
	dish_carrot.animationNumber = 0;
	dish_carrot.animation = 0;
	//包丁のあたり判定範囲を設定
	knifePosition(32*16+22, 16*22+15);
	//人参のアニメーション継続時間リセット
	carrot.count = 0;
	//クッキングボードのサブタイトルの表示を初期化
	cookingboard_subtitle.direction = 0;
	//クッキングのクリア時タイトル初期化
	cookingclear_title.flg = false;
	cookingclear_title.scale = 0;
	cookingclear_title.countFlg = false;
	//包丁のタッチ可能数初期化(最短34回)
	cooking_restnumberoftimes.number = 34;
	//リトライフラグの初期化
	cookingretry_title.flg = false;
	//クッキングのクリア時のスターのスケール値とカウントの初期化
	cooking_clearstar.scale = 0;
	cooking_clearstar.scale = 0;
	cooking_clearstar.count = 0;
	cooking_clearstar.count2 = 0;
	cooking_clearstar.count3 = 0;
	cooking_clearstar.count4 = 0;
	//包丁のアニメーション初期化
	knife.count = 0;
	knife.count2 = 0;
	knife.flg = false;
}