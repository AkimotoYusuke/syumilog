<?php
$character_name = "博麗　霊夢";
$lv = 1;
session_start();
// SESSIONへcharacter_nameを保存する
$_SESSION['character_name'] = $character_name;
// SESSIONへlvを保存する
$_SESSION['lv'] = $lv;
try{
	// require_once関数でデータベース接続処理の外部ファイル($pdo)を読み込みます。
    require_once("./db/dbconnect.php");
    dbconnection();
	// $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
	// $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "root", "");

	//既に同じメールアドレスがある場合、登録画面に戻る
	$stmt = $pdo->prepare('SELECT * FROM syumilog_db.login_account WHERE EMAIL = :email');
	$stmt->execute(array(':email' => $_POST['email']));
	$result = $stmt->fetch(PDO::FETCH_ASSOC);
	$result_mail = $result['EMAIL'] ?? null;
	if ($result_mail !== null) {
		// SESSIONへ登録ミスフラグを保存する
		$_SESSION['registmissFlg'] = true;
		header('Location:./membership_registration.php');
		exit;
	}

	// characters_parametersから博麗　霊夢がLV1の時のパラメータを取得する
	$stmt = $pdo->prepare('SELECT * FROM syumilog_db.characters_parameters WHERE CHARACTER_NAME = :character_name AND LV = :lv');
	$stmt->execute(array(':character_name' => $character_name, ':lv' => $lv));
	$result = $stmt->fetch(PDO::FETCH_ASSOC);

	$position_x = 736;
	$position_y = 144;
	$exp = $result['EXP'];
	$hp = $result['HP'];
	$mp = $result['MP'];
	$str = $result['STR'];
	$vit = $result['VIT'];
	$agi = $result['AGI'];
	$dex = $result['DEX'];

	// ユーザー名、メールアドレス、パスワードを新規登録する
	$sql = "INSERT INTO syumilog_db.login_account (EMAIL, PASSWORD, USERNAME) VALUES (:email, :password, :username);
			SET @insert_USER_ID = LAST_INSERT_ID();
			INSERT INTO syumilog_db.characters_status (USER_ID, CHARACTER_NAME, POSITION_X, POSITION_Y,
														LV, EXP, MAX_HP, HP, MAX_MP, MP, STR, VIT, AGI, DEX, SCORE, BEST_SCORE)
			VALUES (@insert_USER_ID, :character_name, :position_x, :position_y,
					:lv, :exp, :max_hp, :hp, :max_mp, :mp, :str, :vit, :agi, :dex, :score, :best_score)";
	// 挿入する値は空のまま、SQL実行の準備をする
	$stmt = $pdo->prepare($sql);
	// bindValueで実際の値をプレースホルダにバインドする
	$stmt->bindValue(':email', $_POST['email'], PDO::PARAM_STR);
	$stmt->bindValue(':password', password_hash($_POST['pass'], PASSWORD_DEFAULT), PDO::PARAM_STR);
	$stmt->bindValue(':username', $_POST['username'], PDO::PARAM_STR);
	$stmt->bindValue(':character_name', $character_name, PDO::PARAM_STR);
	$stmt->bindValue(':position_x', $position_x, PDO::PARAM_INT);
	$stmt->bindValue(':position_y', $position_y, PDO::PARAM_INT);
	$stmt->bindValue(':lv', $lv, PDO::PARAM_INT);
	$stmt->bindValue(':exp', $exp, PDO::PARAM_INT);
	$stmt->bindValue(':max_hp', $hp, PDO::PARAM_INT);
	$stmt->bindValue(':hp', $hp, PDO::PARAM_INT);
	$stmt->bindValue(':max_mp', $mp, PDO::PARAM_INT);
	$stmt->bindValue(':mp', $mp, PDO::PARAM_INT);
	$stmt->bindValue(':str', $str, PDO::PARAM_INT);
	$stmt->bindValue(':vit', $vit, PDO::PARAM_INT);
	$stmt->bindValue(':agi', $agi, PDO::PARAM_INT);
	$stmt->bindValue(':dex', $dex, PDO::PARAM_INT);
	$stmt->bindValue(':score', 0, PDO::PARAM_INT);
	$stmt->bindValue(':best_score', 0, PDO::PARAM_INT);
	// SQL文を実行
	$stmt->execute();
	// SESSIONへユーザー名を保存する
	$_SESSION['username'] = $_POST['username'];

	// 登録したユーザーのユーザーIDを取得する
	$stmt = $pdo->prepare('SELECT * FROM syumilog_db.login_account WHERE EMAIL = :email');
	$stmt->execute(array(':email' => $_POST['email']));
	$result = $stmt->fetch(PDO::FETCH_ASSOC);
	// SESSIONへユーザーIDを保存する
	$_SESSION['user_id'] = $result['USER_ID'];

}catch(Exception $e){
	// echo "登録が失敗しました：";
	echo $e->getMessage();
	die();
	header('Location:./index.php');
	exit;
}
?>

<!DOCTYPE html>
<html lang="ja">
<head>
	<meta charset="UTF-8">
	<title>登録完了</title>
	<link rel="stylesheet" href="css/login.css">
</head>
<body>
<div id="rogin-parent">
	<div id="rogin-child">
		<h1><img src="images/logo.png" width="203" height="70" alt="趣味Log" id="logoimage"></h1>
		<p><?php echo $_SESSION['username'] ?>さんの登録が完了いたしました。</p>
		<a href="top.php">トップ画面へ戻る</a>
	</div>
</div>
</body>
</html>