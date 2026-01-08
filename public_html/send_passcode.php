<?php
		// SESSIONからloginmissFlgを取得する
		session_start();
		$loginmissFlg = $_SESSION['loginmissFlg'] ?? false;
?>

<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
	<title>パスコード送信</title>
    <link rel="stylesheet" href="css/login.css">
</head>
<body>
<div id="rogin-parent">
    <div id="rogin-child">
        <h1><img src="images/logo.png" width="203" height="70" alt="趣味Log" id="logoimage"></h1>
        <h2 id="title">パスコード送信</h2>
        <p>登録されているメールアドレスを入力し、「パスコード送信」</p>
        ボタンを押してください。</p>
        <p>下記、入力されたメールアドレスへパスコードを送信します。</p>

        <form action="./input_passcode.php" method="POST">
            <p><label>メールアドレス： <input type="email" name="email" maxlength="30" required autocomplete="off"></label></p>

            <?php
				if ($loginmissFlg) {
					echo "<p id=\"mail-or-pass-miss\">※入力されたメールアドレスは、登録されていません。</p>";
                    // SESSIONへログインミスフラグを初期値に戻す為、falseを保存する
					$_SESSION['loginmissFlg'] = false;
				}
			?>
            <input type="submit" name="submit" value="パスコード送信">
            <a href="index.php">ログイン画面へ戻る</a>
        </form>
    </div>
</div>
</body>
</html>
