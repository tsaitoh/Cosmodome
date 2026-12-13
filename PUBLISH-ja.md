# Cosmodome 公開手順

この配布物は公開候補版 1.0.0-rc.1 です。ZIP を展開し、README.md と docs が並ぶ階層をプロジェクトのルートにします。

## 公開前の確認

- ソフトウェアの著者・著作権表示は Takayuki R. Saitoh です。公開先やソフトウェア DOI が確定した時点で CITATION.cff に追記できます。
- MIT の対象は独自コードと独自文書です。JWST の文献値39例は別扱いです。公開先の規程と各資料の利用条件を確認してください。
- Pantheon+ の原表はブラウザが公式配布先から直接取得します。旧版の events.json、sn.json、原表や非公開版の Git 履歴を追加する必要はありません。
- ローカル確認には README.md のコマンドを使用してください。HTML の直接起動より localhost での確認を推奨します。

## GitHub Pages で公開する場合

1. GitHub に新規リポジトリ Cosmodome を作り、展開したプロジェクトの中身を main ブランチ直下に置きます。公開リポジトリにすると、Pages 有効化の前でもソースが閲覧可能になります。
2. Settings → Pages → Build and deployment → Source で Deploy from a branch を選び、main と /docs を指定して Save を押します。
3. Pages に表示された URL を開きます。通常は https://アカウント名.github.io/Cosmodome/ です。

[GitHub 公式の公開元設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 大学などのサーバーで公開する場合

docs の中身を丸ごと HTTPS の公開ディレクトリに配置します。ビルドやサーバー側の処理は不要です。ブラウザから raw.githubusercontent.com への接続と、アプリのスクリプトやスタイルの実行が許可されているか確認します。

## 公開後の動作確認

- 初期画面に P+ 1,533組・1,701件と表示される。
- 出典・謝辞から利用条件と文献一覧を開き、英語に切り替えて戻れる。
- JWST一覧の39例から SN Eos を選び、分光赤方偏移 5.133 が表示される。
- 通信エラー時は再試行するか、原表リンクを保存して「原表を開く」で指定する。内容や改行が変わったファイルは照合に失敗する。
