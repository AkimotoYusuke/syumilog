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
<title>開発etc - 趣味Log</title>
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
			<h1>開発etc / プロジェクト名:「Web幻想郷」</h1>
			<p>下記リンク先および画像は、「東方プロジェクト」の二次創作として、Webでリアルタイムな幻想郷の風景をJavaScriptにて開発しています。<br>
			キャラクターを操作したり、タッチしたりすることで動作します。<br>
			<a href="webgensoukyou.php">リンク先：「Web幻想郷」博麗神社</a>
			<div class="relative">
				<a href="#modal_1"><img src="images/morning01.png" width="600" alt="朝"></a>
				<p>【日中：9時～14時59分時】</p>
				<div class="remodal" data-remodal-id="modal_1">
					<button data-remodal-action="close" class="remodal-close"><img src="images/morning01.png" class="modal_photo_illust"></button>
				</div>
				<a href="#modal_2"><img src="images/night01.png" width="600" alt="夜"></a>
				<p>【夜：18時～23時59分時】</p>
				<div class="remodal" data-remodal-id="modal_2">
					<button data-remodal-action="close" class="remodal-close"><img src="images/night01.png" class="modal_photo_illust"></button>
				</div>
				<a href="#modal_3"><img src="images/hakureireimu.png" width="600" alt="博麗霊夢"></a>
				<p>イラスト「博麗霊夢」</p>
				<div class="remodal" data-remodal-id="modal_3">
					<button data-remodal-action="close" class="remodal-close"><img src="images/hakureireimu.png" class="modal_photo_illust_hakureireimu"></button>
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