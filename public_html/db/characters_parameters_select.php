<?php
    try {
        $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
        // $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "root", "");
        // キャラクターのステータスを取得する
        $stmt = $pdo->prepare('SELECT * FROM syumilog_db.characters_parameters WHERE CHARACTER_NAME = :character_name AND LV = :lv');
		$stmt->execute(array(':character_name' => $_POST['character_name'], ':lv' => $_POST['lv']));
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
        $arr=array('exp'=>$result['EXP'], 'hp'=>$result['HP'], 'mp'=>$result['MP'], 'str'=>$result['STR'],
            'vit'=>$result['VIT'], 'agi'=>$result['AGI'], 'dex'=>$result['DEX']);
        $jsonTest = json_encode($arr);
        echo $jsonTest;
    } catch (PDOException $e) {
        //エラー発生時の処理
        echo $e->getMessage();
        exit;
    }
?>
