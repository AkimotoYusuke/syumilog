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
<title>軽自動車DIY - 趣味Log</title>
<link rel="stylesheet" href="css/style.css">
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
		<div class="solor">
			<h1>軽自動車DIY</h1>
			<p><img src="images/20240824_141745.jpg" width="300" height="300" alt="" class="float_right">
			軽自動車DIYは、軽自動車をキャンピングカーのように使用できるようDIYするのが目的です。<br>
			他にも自然災害時(地震・津波・噴火など)に、生活補助としても利用できるようにすることです。<br>
			右の写真は、スペーシアベースです。ルーフには、ソーラーパネルを設置しています。</p>
		</div>
		<div class="solor">
			<p><img src="images/20240309_094949.jpg" width="300" height="300" alt="" class="float_right">
			以前は、200Wのフレキシブルソーラーパネル(シート型)をルーフに装着して使用していましたが、
			2000Wの蓄電池で満充電するには、4日以上かかることもあり時間がかかっていました。<br>
			フレキシブルソーラーパネルを2枚設置する案を考えましたが、車幅を超えてしまう為、
			ルーフキャリアと安全に固定するのが難しいこともあり、410Wの単結晶型ソーラーパネルを設置することにしました。<br>
			こちらだと車幅内に収まりルーフキャリアとも安全に固定でき、以前より1～2日ほどで蓄電池に満充電できるようになりました。</p>
		</div>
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