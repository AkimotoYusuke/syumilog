<?php
		// SESSIONからloginmissFlgを取得する
		session_start();
		$loginmissFlg = $_SESSION['loginmissFlg'] ?? false;
?>

<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
	<title>ログイン</title>
    <link rel="stylesheet" href="css/login.css">
</head>
<body>
<div id="rogin-parent">
    <div id="rogin-child">
        <h1><img src="images/logo.png" width="203" height="70" alt="趣味Log" id="logoimage"></h1>
        <h2 id="title">ログイン</h2>
        <p>開発中のため、入室は関係者のみとさせていただきます。</p>
        <form action="./login.php" method="POST">
            <p><label>メールアドレス： <input type="email" name="email" maxlength="30" required autocomplete="off"></label></p>
            <p><label>パスワード： <input type="password" name="pass" maxlength="30" required autocomplete="off"></label></p>
            <?php
				if ($loginmissFlg) {
					echo "<p id=\"mail-or-pass-miss\">※メールアドレスまたはパスワードが間違っています</p>";
                    // SESSIONへログインミスフラグを初期値に戻す為、falseを保存する
					$_SESSION['loginmissFlg'] = false;
				}
			?>
            <input type="submit" name="submit" value="ログインする">
            <a href="send_passcode.php">※パスワードを忘れた方へ</a>
        </form>
    </div>
</div>
</body>
</html>
