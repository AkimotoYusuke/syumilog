<?php
	session_start();
	// SESSIONからユーザー名を取得する
	$username = $_SESSION['username'] ?? '';
	// データが存在しない場合は入力ページへリダイレクト
	if ($username === '') {
		header('Location:./index.php');
		exit;
	}
?>

<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>ぷち旅 - 趣味Log</title>
<!-- remodal css -->
<link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/remodal/1.0.5/remodal.min.css">
<link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/remodal/1.0.5/remodal-default-theme.min.css">
<!-- original css -->
<link rel="stylesheet" href="css/style.css">
<!-- jQuery -->
<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js"></script>
<!-- remodal js -->
<script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/remodal/1.0.5/remodal.min.js"></script>
</head>
<body>
<header>
	<h1><a href="top.php"><img src="images/logo.png" width="203" height="70" alt="趣味Log"></a></h1>
	<nav>
		<ul>
			<li><a href="cardiy.php"><img src="images/nav1.png" width="173" height="50" alt="軽自動車DIY"></a></li>
			<li><a href="travel.php"><img src="images/nav2.png" width="173" height="50" alt="ぷち旅"></a></li>
			<li><a href="development_etc.php"><img src="images/nav3.png" width="173" height="50" alt="開発etc"></a></li>
		</ul>
	</nav>
	<div class="admintag">ようこそ<?php echo $username; ?>さん
		<form class="admin" action="./login.php" method="post">
		<input type="hidden" name="action" id="action" value="destroy"/>
		<input type="submit" value="ログアウト" />
		</form>
		<a href="membership_registration.php">新規登録はこちら</a>
	</div>
</header>
<div id="contents">
	<div id="main">
		<article>
			<h1>ぷち旅</h1>
			<p>ぷち旅は、日帰りや数日かけて車中泊で各県を観光・温泉・名物などを回る旅行です。<br>
			<img src="images/star_small.png">マークを押すと、旅行先の写真を見ることができます！！</p>
			<div class="relative">
				<img src="images/map-japan.png" width="600" height="600" alt="">
				<a href="#modal_1"><img src="images/star.png" class="absolute_akita"></a>
				<div class="remodal" data-remodal-id="modal_1">
					<button data-remodal-action="close" class="remodal-close"></button>
					<img src="images/20221104_085412.jpg" class="modal_photo">
					<p class="modal_travel">【2022/11/04】<br>
						秋田県仙北市にある「田沢湖 乳頭温泉郷 秘湯鶴の湯温泉」です。昔ながらの温泉宿が今も残っている風情のある場所です！<br>
						<br><br><br><br><br><br><br><br><br><br></p>
					<img src="images/20221104_085611.jpg" class="modal_photo">
					<p class="modal_travel">奥にいくと、大きな露天風呂があります。この先は、撮影禁止になっています。<br>
						温泉のお湯はとても白いのが特徴で、丁度良い湯加減の為、のんびり入っていられました！<br><br><br><br><br><br><br><br><br><br><br></p>
						<img src="images/20221104_120333.jpg" class="modal_photo">
					<p class="modal_travel">もちろん、食事処もあります。<br>
						室内も昭和以前の風景を感じることができ、とても落ち着きました。<br>
						<br><br><br><br><br><br><br><br><br><br><br></p>
						<img src="images/20221104_121803.jpg" class="modal_photo">
					<p class="modal_travel">一人用お鍋付きの定食セット、とても美味しかったです！<br><br><br><br><br><br><br><br><br><br><br><br><br></p>
						<img src="images/20221104_124519.jpg" class="modal_photo">
					<p class="modal_travel">鮎の塩焼きも食べました！美味しかった～(満腹)<br><br><br><br><br><br><br><br><br><br><br></p>
				</div>

				<a href="#modal_2"><img src="images/star.png" class="absolute_shiga"></a>
				<div class="remodal" data-remodal-id="modal_2">
					<button data-remodal-action="close" class="remodal-close"></button>
					<img src="images/20240913_141541.jpg" class="modal_photo">
					<p class="modal_travel">【2024/09/13】<br>
						兵庫県彦根市の彦根城です！とても綺麗なお城でした。中に入って見たかったのですが、耐震対策工事中で見れませんでした。(残念)<br>
						手前にひこにゃんの立ち絵がありました。本物は時間になると出没するのですが、時間が合わなかったため、会えませんでした・・・(泣)<br><br><br><br><br><br><br><br></p>
					<img src="images/20240914_131037.jpg" class="modal_photo">
					<p class="modal_travel">彦根城近辺には、「夢京橋 キャッスルロード」という大通りがあります。<br>
						ここは、白壁と黒格子で有名な江戸時代の建造物を再現したショップが立ち並ぶ大通りで、土産店や飲食店も多くありました。<br>
						左写真の有名な「近江や」に食べに行きました！<br><br><br><br><br><br><br><br><br></p>
						<img src="images/20240914_133139.jpg" class="modal_photo">
					<p class="modal_travel">「近江牛たたき丼御膳」を注文しました。<br>
						ひこにゃん印字の卵焼きがかわいい(笑顔)<br>
						近江牛は、たたきなので表面は焼いてありますが、中はジューシーで凄く柔らかく美味しかったです！<br><br><br><br><br><br><br><br><br></p>
				</div>
 	       	</div>
		</article>
	</div>
	<div id="sub">
		<aside>
			<ul>
				<li><a href="pastlog.php"><img src="images/bnr_info.png" width="200" height="80" alt="過去のLog一覧"></a></li>
				<li><a href="opinion.php"><img src="images/bnr_opinion.png" width="200" height="50" alt="ご意見・ご感想"></a></li>
			</ul>
		</aside>
	</div>
</div>
<footer>
	<p><small>Copyright 2025 syumilog All rights reserved.</small></p>
</footer>
</body>
</html>