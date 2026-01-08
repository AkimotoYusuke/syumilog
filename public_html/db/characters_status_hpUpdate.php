<?php
    try {
		$pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
        // $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "root", "");
        // キャラクターのステータスを更新する
        $sql = "UPDATE syumilog_db.characters_status
                SET HP = :hp
                WHERE USER_ID = :user_id";
        // 挿入する値は空のまま、SQL実行の準備をする
        $stmt = $pdo->prepare($sql);
        // bindValueで実際の値をプレースホルダにバインドする
        $stmt->bindValue(':user_id', $_POST['user_id'], PDO::PARAM_INT);
        $stmt->bindValue(':hp', $_POST['hp'], PDO::PARAM_INT);

        // SQL文を実行
	    $stmt->execute();
    } catch (PDOException $e) {
        //エラー発生時の処理
        echo $e->getMessage();
        exit;
    }
?>
