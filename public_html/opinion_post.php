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
            <p>ご意見・ご要望いただきましてありがとうございました。<br>
            ※下記データは、「送信」ボタン押下後、データベースへ登録しています。<br>
            現在テストの為、データベースに登録している情報を全てWebページに表示できているか検証をしており、
            実際に運用する際には、個人情報をWebページへ表示はしません。<br>
            また、入力されましたメールアドレスへ受信メールを送らせていただいております。<br>
            受信テスト確認の為、害はありませんのでご安心ください。</p>
            <?php
                $name = $_POST["name"];
                $email = $_POST["email"];
                $zipNo = $_POST["zip11"];
                $address = $_POST["addr11"];
                $telNo = $_POST["telNo"];
                $comment = $_POST["comment"];
                // $member = $_POST["member"];
                // $date = $_POST["date"];
                try {
                    // require_once関数でデータベース接続処理の外部ファイル($pdo)を読み込みます。
                    require_once("./db/dbconnect.php");
                    dbconnection();
                    // $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
                    // $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "root", "");

                    // SQL実行
                    // INSERT文を変数に格納(SQL文の変動箇所をプレースホルダ（:で始まる代替文字列）で指定する)
                    $sql = "INSERT INTO syumilog_db.regist_info (NAME, EMAIL, ZIPNO, ADDRESS, TELNO, COMMENT) VALUES (:name , :email, :zipno, :address, :telno, :comment)";

                    // 挿入する値は空のまま、SQL実行の準備をする
                    $stmt = $pdo->prepare($sql);
                    
                    // bindValueで実際の値をプレースホルダにバインドする
                    $stmt->bindValue(':name', $name, PDO::PARAM_STR);
                    $stmt->bindValue(':email', $email, PDO::PARAM_STR);
                    $stmt->bindValue('zipno', $zipNo, PDO::PARAM_STR);
                    $stmt->bindValue('address', $address, PDO::PARAM_STR);
                    $stmt->bindValue('telno', $telNo, PDO::PARAM_STR);
                    $stmt->bindValue(':comment', $comment, PDO::PARAM_STR);

                    // SQL文を実行
                    $stmt->execute();

                    // データをSELECT文にて全て出力する
                    $data = $pdo->query("SELECT * FROM syumilog_db.regist_info");
                    echo "<table class=\"goyoubouhyou\">";
                    echo "<tr><th scop=\"col\" class=\"id\">ID</th>";
                    echo "<th scop=\"col\" class=\"name\">お名前</th>";
                    echo "<th scop=\"col\" class=\"email\">メールアドレス</th>";
                    echo "<th scop=\"col\" class=\"zipno\">郵便番号</th>";
                    echo "<th scop=\"col\" class=\"address\">住所</th>";
                    echo "<th scop=\"col\" class=\"telno\">電話番号</th>";
                    echo "<th scop=\"col\">ご意見・ご要望</th></tr>";
                    foreach ($data as $row) {
                        echo "<tr><td class=\"id\">" . $row['ID'] . "</td>";
                        echo "<td class=\"name\">" . $row['NAME'] . "</td>";
                        echo "<td class=\"email\">" . $row['EMAIL'] . "</td>";
                        echo "<td class=\"zipno\">" . $row['ZIPNO'] . "</td>";
                        echo "<td class=\"address\">" . $row['ADDRESS'] . "</td>";
                        echo "<td class=\"telno\">" . $row['TELNO'] . "</td>";
                        // echo "<td>" . $row['COMMENT'] . "</td></tr>";
                        echo "<td>" . sanitize_br($row['COMMENT']) . "</td></tr>";
                    }
                    echo "</table>";
                } catch (PDOException $e) {
                    //エラー発生時の処理
                    echo $e->getMessage();
                    exit;
                }

                // 改行コードが入っているコメント(COMMENT)データを同じように改行して出力する
                function sanitize_br($str){
                    return nl2br(htmlspecialchars($str, ENT_QUOTES, 'UTF-8'));
                }

                //エンドユーザーへのご意見・ご感想受信テスト連絡
                mb_language("Japanese");
                mb_internal_encoding("UTF-8");
                
                $to = $email;
                $subject = "【受信テスト】ご意見・ご感想をいただきありがとうございました";
                $headers = 'From: syumimail@syumilog.xsrv.jp' . "\r\n"
                            . 'Return-Path: syumimail@syumilog.xsrv.jp';
                $message ='ご意見・ご感想をいただきありがとうございました。' . "\r\n"
                            . '下記が送信いただきました内容です。' . "\r\n"
                            . 'お名前:' . "{$name}\r\n"
                            . 'メールアドレス:' . "{$email}\r\n"
                            . '郵便番号:' . "{$zipNo}\r\n"
                            . '住所:' . "{$address}\r\n"
                            . '電話番号:' . "{$telNo}\r\n"
                            // 'ご予約期日:' . "{$date}\r\n" .
                            // 'ご予約人数:' . "{$member}" . '人' . "\r\n" .
                            // . 'ご意見・ご感想:' . "{$comment}\r\n"
                            . "ご意見・ご感想: \r\n"
                            . preg_replace("/\r\n|\r|\n/", "\r\n", $comment) . "\r\n"
                            . '今後のご参考にさせていただきます。';

                mb_send_mail($to, $subject, $message, $headers);

                //管理者へのご意見・ご感想受信テスト連絡
                $toAdmin = 'akmtyusk@gmail.com';
                $subjectAdmin = "【受信テスト】" . "{$name}" . "様からのご意見・ご感想の内容のお知らせ";
                $headersAdmin = 'From: syumimail@syumilog.xsrv.jp' . "\r\n"
                            . 'Return-Path: syumimail@syumilog.xsrv.jp';
                $messageAdmin ='下記、ご意見・ご感想の内容です。' . "\r\n"
                            . 'お名前:' . "{$name}" . '様' . "\r\n"
                            . 'メールアドレス:' . "{$email}\r\n"
                            . '郵便番号:' . "{$zipNo}\r\n"
                            . '住所:' . "{$address}\r\n"
                            . '電話番号:' . "{$telNo}\r\n"
                                // 'ご予約期日:' . "{$date}\r\n" .
                                // 'ご予約人数:' . "{$member}" . '人' . "\r\n";
                                // 'ご意見・ご感想:' . "{$comment}\r\n";
                            . "ご意見・ご感想: \r\n"
                            . preg_replace("/\r\n|\r|\n/", "\r\n", $comment);

                mb_send_mail($toAdmin, $subjectAdmin, $messageAdmin, $headersAdmin);
            ?>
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
