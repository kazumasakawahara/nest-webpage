# 会員管理 運用手順（事務局向け）

## 0. 最初のスタッフの登録（管理画面に入れる人が1人もいないとき）

`/members/admin/` は、`members` テーブルで `is_staff = true` の人しか開けない。管理画面の「新規追加」もスタッフでないと使えないので、
**最初の1人だけは、データベースに直接登録する**（河原が行う）。2人目からは「3. スタッフ権限の付与」でよい。

1. Supabase のダッシュボードで本番プロジェクト `nest-webpage-pro` を開く。
   プロジェクトが「Paused」になっていたら、先に「Restore project」で起こす（数分かかる）。
2. SQL Editor で、いま誰がスタッフかを確かめる。
   ```sql
   SELECT email, is_staff, deleted_at FROM members ORDER BY created_at;
   ```
3. 担当者のアドレスがまだ無ければ、スタッフ権限つきで足す（アドレスは小文字で。ログイン時に小文字へそろえて照合するため）。
   ```sql
   INSERT INTO members (email, display_name, role, is_staff, joined_at, note)
   VALUES ('担当者のアドレス', '担当者の氏名', 'member', true, CURRENT_DATE, '事務局スタッフ');
   ```
   すでに会員として登録済みなら、`UPDATE members SET is_staff = true WHERE email = '…' AND deleted_at IS NULL;`
4. 担当者に `/members/sign-in` からログインしてもらい、上の並びに「管理」が出ることを確かめる。

ログイン画面は、登録の無いアドレス・メール送信の失敗・データベースの停止のどれでも、同じ
「このメールアドレスは、まだオンラインの会員登録が済んでいないようです」を出す（登録の有無を外へ漏らさないため）。
見分けるには `audit_logs` の `sign_in_failed` の `detail.reason` を見る。行が1つも増えないときは、データベースが止まっている。

## 1. 新規会員の登録
> 会員登録フォーム（Google フォーム）で届いた分の受付から登録までは、事務局向け手順書 `public/internal/membership-intake-guide.html` にまとめてある。

1. 会員から入会申込書を受領
2. 会費納付を確認
3. `https://www.nponest.com/members/admin/members/new` を開く（本番デプロイ後）
4. 必須項目を入力：メールアドレス・氏名・区分・入会日
5. 「登録」をクリック
6. 新会員にメールで案内：
   > NPO法人 nest 会員ページを開設しました。
   > https://www.nponest.com/members/sign-in
   > 上記ページでご登録のメールアドレスを入力すると、ログインリンクをお送りします。

   会員登録フォームから届いた方は、回答の表の「受付状況」を「完了」にすると、この案内（件名「【nest】会員ページのご案内」）が自動で出る。
   送った結果は同じ行の「案内メール」の列に残る。仕組みは `scripts/create-nest-membership-form.gs` の `onNestMembershipStatusEdit`。
   動かすには、回答の表の「拡張機能 → Apps Script」でスクリプトを貼り替え、`setupNestMembershipDoneMail` を一度だけ実行する
   （貼り替えるとき、`OFFICE_EMAIL` は元のアドレスのままにする）。メールは実行した人の Google アカウントから出て、返信は `OFFICE_EMAIL` に届く。

## 2. 家族会員への昇格
1. 会員一覧から該当者を選択して「編集」
2. 会員区分を「家族会員」に変更
3. 保存

## 3. スタッフ権限の付与
1. 会員編集ページで「スタッフ権限」をチェック
2. 保存
3. 退任時はチェックを外す

## 4. 退会処理
1. 会員編集ページの「退会処理（論理削除）」ボタン
2. 確認ダイアログで OK
3. 該当者のセッションは即時破棄され、再ログイン不可になる

## 5. 機関誌の公開
1. PDF を Supabase Studio で `newsletters` バケットにアップロード
2. `/members/admin/newsletters` で新規登録（タイトル、号、発行日、PDFパス）
3. 表示状態を「○」にする（デフォルトで公開）
4. 会員ページの「お知らせ」で案内する（手動）

## 6. 家族会の次回案内
1. `/members/admin/family` で新規登録（開催日・タイトル・場所・議題）
2. 「これを次回として表示する」にチェック
3. 議事録 PDF は開催後にアップロード → メタ情報に追加

## 7. お知らせの掲載
1. `/members/admin/announcements` で本文を入力
2. 対象（全会員 / 家族会員）と公開フラグを設定
3. 「登録」

## トラブルシューティング
- **ログインメールが届かない** → 迷惑メールフォルダ確認 → Resend ダッシュボードで送信ログ確認
- **会員から「ログインできない」** → admin/members で該当者の退会フラグが ON でないか確認
- **どのアドレスでもログインできない（スタッフも）** → Supabase のプロジェクトが止まっていないか確認（無料プランは、しばらく使われないと自動で止まる）。止まっていたらダッシュボードの「Restore project」で起こす。2026-12-14 に一度止まっていた
  - 止まらないようにする仕掛け：GitHub Actions の `db-keepalive`（`.github/workflows/db-keepalive.yml`）が毎日 6:17 に本番の `/api/db-ping` を呼び、データベースに軽い問い合わせを1回流す。失敗すると GitHub から河原あてに通知のメールが届く。リポジトリに60日間コミットが無いと GitHub が定時実行を止めるので、そのときは Actions の画面で有効に戻す
- **スタッフが1人もいない／管理画面に入れる人がいない** → 「0. 最初のスタッフの登録」
- **PDF が DL できない** → Supabase Storage のパスとレコードの pdf_path が一致しているか確認

## 緊急連絡
- 事務局：093-582-7018（平日 8:00〜20:00）
- 個人情報管理者：林 澄江
