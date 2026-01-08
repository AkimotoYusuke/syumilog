<?php
	try{
		session_start();
		// isset()`関数で変数の存在を確認し、`empty()`関数で空かどうかをチェックする
		if(isset($_POST['email']) && !empty($_POST['email'])) {
			$_SESSION['email'] = $_POST['email'];

			// require_once関数でデータベース接続処理の外部ファイル($pdo)を読み込みます。
			require_once("./db/dbconnect.php");
			dbconnection();
			$stmt = null;
			$stmt = $pdo->prepare('SELECT * FROM syumilog_db.login_account WHERE EMAIL = :email');
			$stmt->execute(array(':email' => $_SESSION['email']));
			$result = $stmt->fetch(PDO::FETCH_ASSOC);
			$result_mail = $result['EMAIL'] ?? null;
			// $result_mail = $result['EMAIL'];
			if ($result_mail === null) {
				// SESSIONへログインミスフラグを保存する
				$_SESSION['loginmissFlg'] = true;
				header('Location:./send_passcode.php');
				exit;
			} else {

				// 0から9までの範囲で安全な乱数を生成し、それを4回繰り返して結合する(例: 7436 のような4桁の数字が出力される)
				$_SESSION['passcode'] = random_int(0, 9) . random_int(0, 9) . random_int(0, 9) . random_int(0, 9);
				//エンドユーザーへのパスコード送信
                mb_language("Japanese");
                mb_internal_encoding("UTF-8");

                $to = $result_mail;
                $subject = "【趣味Log】パスコード送信のお知らせ";
                $headers = 'From: syumimail@syumilog.xsrv.jp' . "\r\n"
                            . 'Return-Path: syumimail@syumilog.xsrv.jp';
                $message ='日々ご利用いただきありがとうございます。' . "\r\n"
                            . '下記パスコードを送信いたしました。' . "\r\n"
							. 'パスコードの有効期限は、7分以内です。' . "\r\n"
                            . 'パスコード:' . "{$_SESSION['passcode']}";
                mb_send_mail($to, $subject, $message, $headers);

                //エンドユーザーへのパスコード送信内容を管理者へ連絡
                $toAdmin = 'akmtyusk@gmail.com';
                $subjectAdmin = "【趣味Log】" . "{$result['USERNAME']}" . "様のパスコード送信のお知らせ";
                $headersAdmin = 'From: syumimail@syumilog.xsrv.jp' . "\r\n"
                            . 'Return-Path: syumimail@syumilog.xsrv.jp';
                $messageAdmin ='【送信内容】日々ご利用いただきありがとうございます。' . "\r\n"
                            . '下記パスコードを送信いたしました。' . "\r\n"
							. 'パスコードの有効期限は、7分以内です。' . "\r\n"
                            . 'パスコード:' . "{$_SESSION['passcode']}";
                mb_send_mail($toAdmin, $subjectAdmin, $messageAdmin, $headersAdmin);

				// 現在の時間(input_passcode.phpでの前回のアクセス時間にあたる)
				$_SESSION['time'] = time();

				// SESSIONへパスコードフラグをfalseを保存する
				$_SESSION['passcodeFlg'] = false;

				// SESSIONへログインミスフラグを保存する
				$_SESSION['loginmissFlg'] = false;
			}
		}
	}catch(Exception $e){
		echo "データベースの接続に失敗しました：";
		echo $e->getMessage();
		die();
	}
?>

<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
	<title>パスコード、新パスワード入力</title>
    <link rel="stylesheet" href="css/login.css">
</head>
<body>
<div id="rogin-parent">
    <div id="rogin-child">
        <h1><img src="images/logo.png" width="203" height="70" alt="趣味Log" id="logoimage"></h1>
        <h2 id="title">パスコード・新パスワード入力</h2>
        <p>メールに受信されましたパスコードおよび新しい</p>
		<p>パスワードを入力してください。</p>
		<form action="./newpassword_login.php" method="POST">
			<p><label>パスコード： <input type="text" name="passcode" size="4" pattern="[0-9]{4}" maxlength="4" placeholder="0123" required autocomplete="off" class="telNumber"></label></p>
			<p><label>新パスワード： <input type="password" name="pass" maxlength="30" required autocomplete="off"></label></p>
			<p><label>新パスワード(確認用)： <input type="password" name="rePass" maxlength="30" required autocomplete="off"></label></p>
			<?php
				if ($_SESSION['loginmissFlg']) {
					echo "<p id=\"mail-or-pass-miss\">※パスコードまたはパスワードが間違っています</p>";
					// SESSIONへログインミスフラグを初期値に戻す為、falseを保存する
					$_SESSION['loginmissFlg'] = false;
				} else if($_SESSION['passcodeFlg']) {
					echo "<p id=\"mail-or-pass-miss\">※パスコードが有効期限切れです(７分以内)</p>";
					// SESSIONへパスコードフラグを初期値に戻す為、falseを保存する
					$_SESSION['passcodeFlg'] = false;
				}
			?>
			<input type="submit" name="submit" value="ログインする">
			<a href="send_passcode.php">パスコード送信画面へ戻る</a>
		</form>
    </div>
</div>
</body>
</html>