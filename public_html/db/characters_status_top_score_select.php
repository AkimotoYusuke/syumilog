<?php
    try {
        $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
        // $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "root", "");
        // 全てのアカウントからトップスコアを取得する
        $stmt = $pdo->prepare('SELECT MAX(BEST_SCORE) FROM syumilog_db.characters_status');
		$stmt->execute();
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
        $arr=array('top_score'=>$result['MAX(BEST_SCORE)']);
        $jsonTest = json_encode($arr);
        echo $jsonTest;
    } catch (PDOException $e) {
        //エラー発生時の処理
        echo $e->getMessage();
        exit;
    }
?>
