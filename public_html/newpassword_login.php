<?php
	try{
		session_start();
		//$_SESSION['time']の読み込み
		$lasttime = $_SESSION['time'];      //前回のアクセス時間
		//有効期限
		$expire = 420;         //420秒(7分)
		//期限切れ判定
		$timestamp = time();                    //現在の時間
		$chktime = $timestamp - $lasttime;

		//1分以上経過時は期限切れのページへ遷移
		if((!empty($lasttime) and $chktime > $expire)) {
			// $_SESSION['passcode'] = null;
			$_SESSION['passcodeFlg'] = true;
			header('Location:./input_passcode.php'); //期限切れ表示ページ
			exit;
		}
		// if($_SESSION['passcode'] !== $_POST['passcode'] || $_POST['pass'] !== $_POST['rePass']) {
		if(!(strcmp($_SESSION['passcode'], $_POST['passcode']) == 0) || !(strcmp($_POST['pass'], $_POST['rePass']) == 0)) {
			$_SESSION['loginmissFlg'] = true;
			header('Location:./input_passcode.php');
			exit;
		}

		// require_once関数でデータベース接続処理の外部ファイル($pdo)を読み込みます。
        require_once("./db/dbconnect.php");
        dbconnection();
		$stmt = $pdo->prepare('SELECT * FROM syumilog_db.login_account WHERE EMAIL = :email');
		$stmt->execute(array(':email' => $_SESSION['email']));
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
	
		if(password_verify($_POST['pass'], $result['PASSWORD'])){
			// 登録されているパスワードと同じ場合、入力エラーとする
			$_SESSION['loginmissFlg'] = true;
			header('Location:./input_passcode.php');
			exit;
		} else {
			// SESSIONへユーザーIDを保存する
			$_SESSION['user_id'] = $result['USER_ID'];
			// SESSIONへユーザー名を保存する
			$_SESSION['username'] = $result['USERNAME'];

			// ユーザーのパスワードを更新する
			$sql = "UPDATE syumilog_db.login_account
					SET PASSWORD = :password
					WHERE USER_ID = :user_id";
			// 挿入する値は空のまま、SQL実行の準備をする
			$stmt = $pdo->prepare($sql);
			// bindValueで実際の値をプレースホルダにバインドする
			$stmt->bindValue(':user_id', $_SESSION['user_id'], PDO::PARAM_INT);
			$stmt->bindValue(':password', password_hash($_POST['pass'], PASSWORD_DEFAULT), PDO::PARAM_STR);
			// SQL文を実行
			$stmt->execute();

			$stmt = $pdo->prepare('SELECT * FROM syumilog_db.characters_status WHERE USER_ID = :user_id');
			$stmt->execute(array(':user_id' => $_SESSION['user_id']));
			$result = $stmt->fetch(PDO::FETCH_ASSOC);
			// SESSIONへcharacter_nameを保存する
			$_SESSION['character_name'] = $result['CHARACTER_NAME'];
			// SESSIONへlvを保存する
			$_SESSION['lv'] = $result['LV'];

			// セキュリティーの為、$_SESSION['email']のユーザーメールアドレスは削除
			$_SESSION['email'] = null;

			// echo "ログイン認証に成功した場合、ホームページを開く";
			header('Location:./top.php');
		}
	}catch(Exception $e){
		echo "データベースの接続に失敗しました：";
		echo $e->getMessage();
		die();
	}
?>