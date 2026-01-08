<?php
	if ($_POST["action"] == "destroy") {
		session_start();
		session_destroy();
		header('Location:./index.php');
		exit;
	}
	try{
		// require_once関数でデータベース接続処理の外部ファイル($pdo)を読み込みます。
        require_once("./db/dbconnect.php");
        dbconnection();
		$stmt = $pdo->prepare('SELECT * FROM syumilog_db.login_account WHERE EMAIL = :email');
		$stmt->execute(array(':email' => $_POST['email']));
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
	
		if(password_verify($_POST['pass'], $result['PASSWORD'])){
			session_start();
			// SESSIONへユーザー名を保存する
			$_SESSION['username'] = $result['USERNAME'];
			// SESSIONへユーザーIDを保存する
			$_SESSION['user_id'] = $result['USER_ID'];

			$stmt = $pdo->prepare('SELECT * FROM syumilog_db.characters_status WHERE USER_ID = :user_id');
			$stmt->execute(array(':user_id' => $result['USER_ID']));
			$result = $stmt->fetch(PDO::FETCH_ASSOC);
			// SESSIONへcharacter_nameを保存する
			$_SESSION['character_name'] = $result['CHARACTER_NAME'];
			// SESSIONへlvを保存する
			$_SESSION['lv'] = $result['LV'];

			// echo "ログイン認証に成功した場合、ホームページを開く";
			header('Location:./top.php');
		}else{
			// echo "ログイン認証に失敗した場合、ログイン画面に戻る";
			session_start();
			$_SESSION['loginmissFlg'] = true;
			header('Location:./index.php');
		} 
	}catch(Exception $e){
		echo "データベースの接続に失敗しました：";
		echo $e->getMessage();
		die();
	}
?>