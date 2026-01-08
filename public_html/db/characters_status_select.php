<?php
    try {
        // require_once関数でデータベース接続処理の外部ファイル($pdo)を読み込みます。
        // require("./db/dbconnect.php");
        // dbconnection();
        $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
        // $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "root", "");
        // キャラクターのステータスを取得する
        $stmt = $pdo->prepare('SELECT * FROM syumilog_db.characters_status WHERE USER_ID = :user_id');
		$stmt->execute(array(':user_id' => $_POST['user_id']));
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
        $arr=array('character_name'=>$result['CHARACTER_NAME'], 'lv'=>$result['LV'], 'exp'=>$result['EXP'], 'max_hp'=>$result['MAX_HP'], 'hp'=>$result['HP'],
            'max_mp'=>$result['MAX_MP'], 'mp'=>$result['MP'], 'str'=>$result['STR'], 'vit'=>$result['VIT'], 'agi'=>$result['AGI'], 'dex'=>$result['DEX'],
            'score'=>$result['SCORE'], 'best_score'=>$result['BEST_SCORE']);
        $jsonTest = json_encode($arr);
        echo $jsonTest;
    } catch (PDOException $e) {
        //エラー発生時の処理
        echo $e->getMessage();
        exit;
    }
?>
