# Cosmodome 公開版の運用

[公開ページ](https://tsaitoh.github.io/Cosmodome/) は main ブランチの docs/ を配信します。ビルドは不要です。公開範囲や Pages 設定の変更は通常の更新には不要です。

## 更新と確認

1. main を最新にして作業ブランチを作成します。変更前に Node.js 22 以上で `node tests/verify.cjs` を実行します。
2. docs/ を編集します。データやスクリプトを更新した場合は DATA.md に従い、index.html の3本のスクリプトのバージョンを一緒に変更します。Pantheon+ の原表・加工表はコミットしません。
3. `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` を実行し、[ローカル画面](http://127.0.0.1:8000/) で確認します。日英切替、JWST一覧、全画面と復帰、狭い画面、出典リンクを確認します。
4. コミット前に `node tests/verify.cjs` と `git diff --check` を実行します。現行版の期待値は1,533組、1,701行、JWST 39例です。通信できない場合の補助確認には `node tests/verify.cjs /path/to/Pantheon+SH0ES.dat` を使えます。ハッシュ不一致時は検証を無効化せず、取得先とファイルの版を確認してください。
5. 作業ブランチをプッシュし、プルリクエストの差分を確認して main へマージします。Actions で Pages の完了を確認し、公開URLで手順3の確認を繰り返します。表示が古ければキャッシュを使わず再読み込みし、配信元が main の /docs であることを確認します。

## リリースと復旧

- 正式に配布する版では CITATION.cff の version と date-released を実際の版・公開日に合わせます。対象コミットにタグを付け、GitHub Releases で同じタグを選択します。自動生成のソースアーカイブで足りる場合は ZIP の追加は不要です。
- 旧版の配布物を残す場合は、元の ZIP が入っているコミット 7edaf16 から `git show 7edaf16:Cosmodome-1.0.0-rc.1.zip > ../Cosmodome-1.0.0-rc.1.zip` で取り出し、内容を照合して該当する旧版の Release に添付します。修正版と取り違えないでください。
- 不具合があれば、原因のコミットを作業ブランチで git revert し、再テスト後にマージします。共有済みの main の履歴は書き換えません。
