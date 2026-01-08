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
<title>過去のLog一覧 - 趣味Log</title>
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
		<article>
			<h1>過去のLog一覧</h1>
			<table>
				<caption>
					<strong>軽自動車DIY</strong>
					<p>軽自動車(スペーシアベース)を購入以降、下記DIYを少しづつ実施しています。</p>
				</caption>
				<tr>
					<th scope="col" class="date">日付</th>
					<th scope="col">項目</th>
				</tr>
				<tr>
					<td class="date">2023/08/05</td>
					<td>スペーシアベース購入</td>
				</tr>
				<tr>
					<td class="date">2023/10/22</td>
					<td>スペーシアベースのルーフにフレキシブル200Wソーラーパネルを設置。車内の蓄電池へ電力を供給。</td>
				</tr>
				<tr>
					<td class="date">2023/12/09</td>
					<td>車内にポータブルエアコン(吸排気口とダクト含む)とポータブル冷蔵庫を設置</td>
				</tr>
				<tr>
					<td class="date">2024/03/03</td>
					<td>スペーシアベースのルーフに単結晶タイプの410Wソーラーパネルを改修設置</td>
				</tr>
				<tr>
					<td class="date">2024/03/13</td>
					<td>車内にシンクと電子レンジを設置。</td>
				</tr>
				<tr>
					<td class="date">2024/04/24</td>
					<td>車内の天井に照明を設置。また、シンクの上に台を載せることにより、テーブル設置。</td>
				</tr>
				<tr>
					<td class="date">2024/08/24</td>
					<td>車内のポータブルエアコンの吸排気口・ダクト改修</td>
				</tr>
				<tr>
					<td class="date">2024/09/07</td>
					<td>エンジンルームのオルタネーターから車内へケーブルを通して蓄電池へ供給</td>
				</tr>
			</table>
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
