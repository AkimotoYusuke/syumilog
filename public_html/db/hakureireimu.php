<?php
    try {
		$pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
        // $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "root", "");
		$stmt = $pdo->prepare('SELECT * FROM syumilog_db.reimu_comment WHERE ID = :id');
		$stmt->execute(array(':id' => $_POST['id']));
		$result = $stmt->fetch(PDO::FETCH_ASSOC);
        echo $result['COMMENT'];
    } catch (PDOException $e) {
        //エラー発生時の処理
        echo $e->getMessage();
        exit;
    }
?>
