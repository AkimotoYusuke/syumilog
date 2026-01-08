<?php
		// SESSIONからregistmissFlgを取得する
		session_start();
		$registmissFlg = $_SESSION['registmissFlg'] ?? false;
?>

<!DOCTYPE html>
<html lang="ja">
<head>
	<meta charset="UTF-8">
	<title>新規登録</title>
	<link rel="stylesheet" href="css/login.css">
	<script type="text/javascript" src="./js/app.js"></script>
</head>
<body>
<div id="rogin-parent">
	<div id="rogin-child">
		<h1><img src="images/logo.png" width="203" height="70" alt="趣味Log" id="logoimage"></h1>
		<h2 id="title">新規登録</h2>
		<form action="membership_registration_insert.php" method="POST" onSubmit="return checkRegist()">
			<p><label>ユーザー名： <input type="text" name="username" placeholder="趣味田小次郎" maxlength="6" required  autocomplete="off"></label></p>
			<p><label>メールアドレス： <input type="email" name="email" placeholder="aiueo@gmail.com" maxlength="30" required  autocomplete="off"></label></p>
			<p><label>パスワード： <input type="password" name="pass" placeholder="abcd1234" maxlength="30" required  autocomplete="off"></label></p>
			<?php
				if ($registmissFlg) {
					echo "<p id=\"mail-or-pass-miss\">※既に登録されているメールアドレスです</p>";
					// SESSIONへ登録ミスフラグを初期値に戻す為、falseを保存する
					$_SESSION['registmissFlg'] = false;
				}
			?>
			<input type="submit" name="submit" value="登録する"> <a href="top.php">トップ画面へ戻る</a>
		</form>
	</div>
</div>
</body>
</html>