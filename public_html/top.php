<?php
	session_start();
	// SESSIONからユーザー名を取得する
	$username = $_SESSION['username'] ?? '';
	// SESSIONへ登録ミスフラグを初期値に戻す為、falseを保存する
	$_SESSION['registmissFlg'] = false;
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
<title>TOP - 趣味Log</title>
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<header>
	<h1><img src="images/logo.png" width="203" height="70" alt="趣味Log"></h1>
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
		<p id="graphic"><img src="images/graphic.jpg" width="570" height="300" alt="ハピネスフィットネスクラブでは さまざまなプログラムをご用意しております。"></p>
		<section>
			<h2>お知らせ</h2>
			<p>はじめまして。「趣味Log」ホームページ管理者です。<br>
			このホームページは、プログラミング(HTML、CSS、JavaScript、JQuery、PHP、SQL)の検証のため、現在非公開としています。<br>
			主に私の趣味を掲載しているサイトになります。
			</p>
		</section>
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
