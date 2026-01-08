<?php
    try {
		$pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
        // $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "root", "");
        // キャラクターのステータスを更新する
        $sql = "UPDATE syumilog_db.characters_status
                SET LV = :lv, EXP = :exp, MAX_HP = :max_hp, HP = :hp, MAX_MP = :max_mp, MP = :mp, STR = :str, VIT = :vit, AGI = :agi, DEX = :dex
                WHERE USER_ID = :user_id";
        // 挿入する値は空のまま、SQL実行の準備をする
        $stmt = $pdo->prepare($sql);
        // bindValueで実際の値をプレースホルダにバインドする
        $stmt->bindValue(':user_id', $_POST['user_id'], PDO::PARAM_INT);
        $stmt->bindValue(':lv', $_POST['lv'], PDO::PARAM_INT);
        $stmt->bindValue(':exp', $_POST['exp'], PDO::PARAM_INT);
        $stmt->bindValue(':max_hp', $_POST['max_hp'], PDO::PARAM_INT);
        $stmt->bindValue(':hp', $_POST['hp'], PDO::PARAM_INT);
        $stmt->bindValue(':max_mp', $_POST['max_mp'], PDO::PARAM_INT);
        $stmt->bindValue(':mp', $_POST['mp'], PDO::PARAM_INT);
        $stmt->bindValue(':str', $_POST['str'], PDO::PARAM_INT);
        $stmt->bindValue(':vit', $_POST['vit'], PDO::PARAM_INT);
        $stmt->bindValue(':agi', $_POST['agi'], PDO::PARAM_INT);
        $stmt->bindValue(':dex', $_POST['dex'], PDO::PARAM_INT);
        // SQL文を実行
	    $stmt->execute();
    } catch (PDOException $e) {
        //エラー発生時の処理
        echo $e->getMessage();
        exit;
    }
?>
