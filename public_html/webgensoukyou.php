<?php
	session_start();
	// SESSIONからユーザー名を取得する
	$username = $_SESSION['username'] ?? '';
	// データが存在しない場合は入力ページへリダイレクト
	if ($username === '') {
		header('Location:./index.php');
		exit;
	}
	// SESSIONからユーザーIDを取得する
	$user_id = $_SESSION['user_id'];
	// SESSIONからcharacter_nameを取得する
	$character_name = $_SESSION['character_name'];

	try{
		// require_once関数でデータベース接続処理の外部ファイル($pdo)を読み込みます。
		require_once("./db/dbconnect.php");
        // require("./db/dbconnect.php");
        dbconnection();
		// $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
		// $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "root", "");

		$stmt = $pdo->prepare('SELECT * FROM syumilog_db.characters_status WHERE USER_ID = :user_id');
		$stmt->execute(array(':user_id' => $user_id));
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
		// SESSIONへcharacter_nameを保存する
		// $_SESSION['character_name'] = $result['CHARACTER_NAME'];
		// SESSIONへlvを保存する
		$_SESSION['lv'] = $result['LV'];

		// SESSIONからlvを取得する
		$lv = $_SESSION['lv'];

		// var_dump($_SESSION['lv']);

	}catch(Exception $e){
		echo "データベースの接続に失敗しました：";
		echo $e->getMessage();
		die();
	}
?>

<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>「Web幻想郷」博麗神社 - 趣味Log</title>
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<header class="webgensoukyouHeader">
	<h1><a href="top.php"><img src="images/logo.png" width="203" height="70" alt="趣味Log"></a></h1>
	<nav class="webgensoukyouNav">
		<ul>
			<li><a href="cardiy.php"><img src="images/nav1.png" width="173" height="50" alt="軽自動車DIY"></a></li>
			<li><a href="travel.php"><img src="images/nav2.png" width="173" height="50" alt="ぷち旅"></a></li>
			<li><a href="development_etc.php"><img src="images/nav3.png" width="173" height="50" alt="開発etc"></a></li>
		</ul>
	</nav>
	<div class="weather">
		<div id="output">天気予報データ取得中・・・</div>
    	<div id="weatherInfo"></div>
  	</div>
		<div class="admintag">ようこそ<?php echo $username; ?>さん
			<form class="admin" action="./login.php" method="post">
			<input type="hidden" name="action" id="action" value="destroy"/>
			<input type="submit" value="ログアウト" />
			</form>
			<a href="membership_registration.php">新規登録はこちら</a>
		</div>
	<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.7.0/jquery.min.js"></script>
	<script type="text/javascript" src="js/weather.js"></script>
</header>
<div id="webgensoukyouContents">
	<h1>「Web幻想郷」博麗神社</h1>
	<p>・キーボードまたは下記の矢印キー(▲、▼、◀、▶)でキャラクターの移動ができます。また、キャラクターをクリックすると喋ります。
	<canvas id="canvas"></canvas>
	<script type="text/javascript" src="js/map.js"></script>
	<script type="text/javascript" src="js/map_player.js"></script>
	<script type="text/javascript" src="js/map_enemy.js"></script>
	<script type="text/javascript" src="js/map_npc.js"></script>
	<script type="text/javascript" src="js/map_kougekiyou.js"></script>
	<script type="text/javascript" src="js/cherryblossom_animation.js"></script>
	<script type="text/javascript" src="js/rain_animation.js"></script>
	<script>
		let php_text = '<?php echo $username; ?>';
		let php_user_id = '<?php echo $user_id; ?>';
		let php_character_name = '<?php echo $character_name; ?>';
		let php_lv = '<?php echo $lv; ?>';
	</script>
	<script type="text/javascript" src="js/hakureijinjya.js"></script>
</div>
<!-- <footer>
	<p><small>Copyright 2025 syumilog All rights reserved.</small></p>
</footer> -->
</body>
</html>