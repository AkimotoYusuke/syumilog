<?php
    try {
		$pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
        // $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "root", "");
        // キャラクターのスコアとベストスコアを更新する
        $sql = "UPDATE syumilog_db.characters_status
                SET SCORE = :score, BEST_SCORE = :best_score
                WHERE USER_ID = :user_id";
        // 挿入する値は空のまま、SQL実行の準備をする
        $stmt = $pdo->prepare($sql);
        // bindValueで実際の値をプレースホルダにバインドする
        $stmt->bindValue(':user_id', $_POST['user_id'], PDO::PARAM_INT);
        $stmt->bindValue(':score', $_POST['score'], PDO::PARAM_INT);
        $stmt->bindValue(':best_score', $_POST['best_score'], PDO::PARAM_INT);

        // SQL文を実行
	    $stmt->execute();
    } catch (PDOException $e) {
        //エラー発生時の処理
        echo $e->getMessage();
        exit;
    }
?>
