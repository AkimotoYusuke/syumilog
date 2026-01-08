
<?php
    function dbconnection() {
        global $pdo, $e;
        try {
            $pdo = new PDO("mysql:host=localhost; dbname=syumilog_db; charset=utf8", "syumilog_user", "syumilogpass");
            // $pdo = new PDO(
            //     'mysql:dbname=db_test;host=localhost;charset=utf8mb4',//dbname=で参照先のDB名を切り替えられます。
            //     'root',//初期設定ではユーザー名は「root」です。
            //     '',//初期設定ではパスワードは「root」もしくは「''(空文字)」です。「'root'」でうまくいかない場合は「''」で試してみてください。
            //     [
            //             PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            //             PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            //     ]
            // );
        //  echo "DB接続に成功しました。";
        } catch (PDOException $e) {
            //エラー発生時の処理
            echo "データベースの接続に失敗しました：";
            echo $e->getMessage();
            exit();
        }
    }
?>
