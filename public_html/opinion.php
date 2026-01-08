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
<title>ご意見・ご感想 - 趣味Log</title>
<link rel="stylesheet" href="css/style.css">
<script src="https://yubinbango.github.io/yubinbango/yubinbango.js" charset="UTF-8"></script>
<script type="text/javascript" src="./js/app.js"></script>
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
			<h1>ご意見・ご感想</h1>
			<p>ご意見・ご感想がありましたら、皆さまのお声をお聞かせください。<br>
			※送信されますと、入力されたメールアドレスへ入力内容が送信されます。<br>
			 受信テスト確認の為、害のあるメールではありませんのでご安心ください。</p>
			<form class="h-adr" action="./opinion_post.php" method="POST" onSubmit="return checkSubmit()">
				<span class="p-country-name" style="display:none;">Japan</span>
                <p><label>お名前(必須)<br>
					<input type="text" name="name" placeholder="山田太郎" maxlength="20" required class="textfield"></label></p>
					<p><label>メールアドレス(必須)<br>
					<input type="email" name="email" placeholder="aiueo@gmail.com" maxlength="30" required class="mailaddress"></label></P>
					<p><label>郵便番号・住所(※プログラミング検証の為、表示しており記入しなくて大丈夫です)<br>
					〒 <input type="text" name="zip11" size="10" pattern="[0-9]{7}" maxlength="7" placeholder="1234567" class="p-postal-code"><br>
					<input type="text" name="addr11" size="60" maxlength="40" placeholder="〇〇県△△市◇◇町〇-△-◇ マンション名 〇号室" class="p-region p-locality p-street-address p-extended-address"></label></p>
					<p><label>電話番号(※プログラミング検証の為、表示しており記入しなくて大丈夫です)<br>
					<input type="text" name="telNo" size="15" pattern="[0-9]{11}" maxlength="11" placeholder="01234567890" class="telNumber"></label></p>
					<p><label>ご意見・ご感想(必須)<br>
					<textarea name="comment" placeholder="ここには自由にご意見・ご要望を記入してください" maxlength="64" required></textarea></label></p>
					<p><input type="submit" value="送信">
					<input type="reset" value="リセット"></p>
			</form>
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
