/**
 * nest 会員登録（入会申込）フォーム 自動生成スクリプト（Google Apps Script）
 * =====================================================================
 *
 * 「入会申込フォーム」を Google フォームとして一発で作成するスクリプトです。
 * 手順書（public/internal/google-form-setup-guide.html）の STEP 1〜6 を
 * すべて自動化します。実行すると次の状態のフォームが出来上がります：
 *
 *   - 質問15項目（会員区分・氏名・連絡先・同意 など。必須/任意も設定済み）
 *   - 個人情報の越境移転についての同意文（米国サーバ経由の明示）
 *   - 送信後の確認メッセージ（会費案内つき）
 *   - 回答集約用スプレッドシート「入会申込_回答」＋ 事務局管理列
 *   - 送信のたびに自動で動く Level 2 処理：
 *       ① 事務局への通知メール
 *       ② 申込者への会費案内メール（自動返信）
 *       ③ スプレッドシート「受付状況」を「未対応」に初期化
 *   - 「受付状況」を「完了」に書き換えたときに自動で動く処理：
 *       ④ その方へ「【nest】会員ページのご案内」（ログインの方法）のメールを送る
 *          （すでに動いているフォームに足すときは、いちばん下の
 *            setupNestMembershipDoneMail を一度だけ実行する）
 *
 * 【使い方】
 *   1. 事務局共用 Google アカウントで https://script.google.com/ を開き、
 *      「新しいプロジェクト」を作成
 *   2. このファイルの中身を全部コピーして、エディタに貼り付け（既存コードは消す）
 *   3. 下の OFFICE_EMAIL が通知先（担当者）のアドレスになっているか確認
 *   4. 関数選択を「createNestMembershipForm」にして ▶実行
 *   5. 初回は権限の承認ダイアログが出るので許可
 *      （フォーム作成・スプレッドシート作成・メール送信・トリガーの権限）
 *   6. 実行ログ（表示 → ログ／Ctrl+Enter）に出力される URL を確認：
 *        - 公開URL（回答用）        … QR・共有用
 *        - 埋め込みURL（embedded）    … サイトに貼る用
 *        - 編集URL                   … 後から項目を編集する用
 *   7. ログの「公開URL」を河原さんに伝える
 *      → サイト側（join.astro）への QR コード配置・動線実装（Phase C）に進む
 *
 * 【テーマカラー・ロゴについて】
 *   テーマカラー（nest 緑 #2D5A27）とヘッダーロゴは Apps Script では設定できません。
 *   作成後、編集URL を開いてパレットアイコンから手動で設定してください（任意）。
 *
 * 【通知先メールを後で変えるとき】
 *   OFFICE_EMAIL を書き換えて保存するだけで反映されます
 *   （onNestMembershipSubmit が OFFICE_EMAIL を参照しているため、フォーム再作成は不要）。
 *   確認用に setOfficeEmailOnly を実行すると現在値をログに出します。
 */

// ▼▼▼ 回答の通知先（担当者）メールアドレス ▼▼▼
var OFFICE_EMAIL = 'nest-kimachi@poplar.ocn.ne.jp';
// ▲▲▲

// 紙の申込書（同意文・確認メッセージから参照）
var PAPER_FORM_URL = 'https://www.nponest.com/pdfs/forms/membership-application.html';

// 事務局の電話と受付時間（ホームページの表記に合わせる）
var OFFICE_TEL_LINE = '093-582-7018（月〜金 9:00〜18:00、祝日も営業）';

// 会員あてのメールに出す差出人の名前。
// メールはトリガーを付けた人の Google アカウントから出るので、会員が「返信」を押したときに
// その人ではなく事務局（OFFICE_EMAIL）へ届くよう、返信先も事務局にしておく。
var MAIL_SENDER_NAME = 'NPO法人 nest 事務局';

// 会員ページのログイン画面
var MEMBERS_SIGN_IN_URL = 'https://www.nponest.com/members/sign-in';

// 回答の表の列の名前（事務局が書き込む列）
var COL_STATUS = '受付状況';
var COL_FEE = '会費確認';
var COL_MEMO = '事務局メモ';
var COL_GUIDE_MAIL = '案内メール';
var COL_NAME = 'お名前（団体の場合は団体名）';
var COL_EMAIL = 'メールアドレス';
var STATUS_DONE = '完了';

// ── フォームの文面 ────────────────────────────────────────────
// 2026年12月、20周年記念誌『巣箱』第16号の挨拶文で、すでに会員の方にも
// オンラインでの登録をお願いした。新しく入会する方と同じフォームを使うので、
// 「入会申込」ではなく「会員登録」と呼び、すでに会員の方への説明を添える。
// createNestMembershipForm（新規作成）と updateNestMembershipFormText（既存フォームの
// 書き換え）の両方が、ここの文面を使う。
var FORM_TITLE = 'NPO法人 nest 会員登録フォーム（入会のお申し込みもこちら）';

var FORM_DESCRIPTION =
  'NPO法人 nest の会員登録フォームです。\n' +
  '新しく入会される方も、すでに会員の方も、こちらからご登録ください。\n\n' +
  'すでに会員の方へ\n' +
  '会員情報をオンラインでまとめて管理することになりました。お手数ですが、' +
  'いまの会員区分を選んで、改めてご登録をお願いします。入会金を改めていただくことはありません。\n\n' +
  'ご不明な点は事務局まで：' + OFFICE_TEL_LINE + '\n' +
  '紙の申込書をご希望の方は、こちらから印刷できます。\n' +
  PAPER_FORM_URL;

var FORM_CONFIRMATION =
  'ご登録ありがとうございます。\n' +
  '内容を確認のうえ、事務局よりご連絡いたします。\n\n' +
  '【会費について】\n' +
  'すでに会員の方は、入会金は不要です。年会費はこれまでどおりです。\n\n' +
  '新しく入会される方\n' +
  '・正会員：入会金 ¥1,000 ＋ 年会費 ¥2,000\n' +
  '・賛助会員（個人・団体）：年会費 ¥2,000\n\n' +
  'お支払いは、当面は現金でお願いしております。\n' +
  '事務局へご持参いただくか、行事の際にお渡しください。\n' +
  '（オンライン決済は今後対応予定です）\n\n' +
  'ご不明な点は事務局まで：' + OFFICE_TEL_LINE;

var MEMBER_TYPE_TITLE = '会員区分';
// 正会員の方に、家族か支援者かをうかがう質問（会員ページの出し分けに使う）
var TACHIBA_TITLE = 'お立場（正会員の方）';
var TACHIBA_HELP =
  '正会員の方だけお答えください。会員ページでお見せする内容を、お立場に合わせるためにうかがいます。';
var TACHIBA_CHOICES = [
  'ご家族（障がいのある方の親・きょうだいなど）',
  '支援者（福祉・医療・教育などの仕事や活動で関わっている方）',
];
var MEMBER_TYPE_HELP =
  'すでに会員の方は、いまの区分を選んでください。入会金は新しく正会員になる方だけです。';

/**
 * メイン：フォーム＋スプレッドシートを作成し、全項目・確認文・自動処理をセットする。
 */
function createNestMembershipForm() {
  var form = FormApp.create(FORM_TITLE);

  form.setTitle(FORM_TITLE);
  form.setDescription(FORM_DESCRIPTION);
  form.setConfirmationMessage(FORM_CONFIRMATION);
  form.setCollectEmail(false);          // メールはフォーム項目として個別に取得する
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setProgressBar(false);
  // 一般公開フォーム：ログイン不要・回答回数無制限にする
  // （Workspace アカウントで作ると既定でログイン必須になり、一般の方が回答できないため）
  form.setRequireLogin(false);
  form.setLimitOneResponsePerUser(false);

  // 1. 会員区分（必須・単一選択）
  form.addMultipleChoiceItem()
    .setTitle(MEMBER_TYPE_TITLE)
    .setHelpText(MEMBER_TYPE_HELP)
    .setRequired(true)
    .setChoiceValues([
      '正会員（入会金¥1,000＋年会費¥2,000）',
      '賛助会員（個人）（年会費¥2,000）',
      '賛助会員（団体）（年会費¥2,000）',
    ]);

  // 1-2. お立場（正会員の方だけ・任意・単一選択）
  form.addMultipleChoiceItem()
    .setTitle(TACHIBA_TITLE)
    .setHelpText(TACHIBA_HELP)
    .setChoiceValues(TACHIBA_CHOICES);

  // 2. お名前（団体の場合は団体名）（必須）
  form.addTextItem()
    .setTitle('お名前（団体の場合は団体名）')
    .setRequired(true);

  // 3. お名前（ふりがな）（必須）
  form.addTextItem()
    .setTitle('お名前（ふりがな）')
    .setRequired(true);

  // 4. メールアドレス（必須・メール形式チェック）
  var emailValidation = FormApp.createTextValidation()
    .setHelpText('正しいメールアドレスを入力してください。')
    .requireTextIsEmail()
    .build();
  form.addTextItem()
    .setTitle('メールアドレス')
    .setRequired(true)
    .setValidation(emailValidation);

  // 5. 電話番号（必須）
  form.addTextItem()
    .setTitle('電話番号')
    .setRequired(true);

  // 6. 郵便番号（必須）
  form.addTextItem()
    .setTitle('郵便番号')
    .setRequired(true);

  // 7. 住所（必須）
  form.addTextItem()
    .setTitle('住所')
    .setRequired(true);

  // 8. 生年月日（任意・年を含む）
  form.addDateItem()
    .setTitle('生年月日')
    .setIncludesYear(true);

  // 9. ご職業・ご所属（任意）
  form.addTextItem()
    .setTitle('ご職業・ご所属');

  // 10. nest を知ったきっかけ（任意・複数選択）
  form.addCheckboxItem()
    .setTitle('nest を知ったきっかけ')
    .setChoiceValues([
      'Webサイト',
      '知人の紹介',
      'イベント・講演会',
      'SNS',
      'その他',
    ]);

  // 11. 入会の動機・nest への期待（任意・長文）
  form.addParagraphTextItem()
    .setTitle('入会の動機・nest への期待');

  // 12. ボランティア参加への意向（任意・単一選択）
  form.addMultipleChoiceItem()
    .setTitle('ボランティア参加への意向')
    .setChoiceValues(['希望する', '応相談', '希望しない']);

  // 13. 緊急連絡先（任意・長文）
  form.addParagraphTextItem()
    .setTitle('緊急連絡先（任意）')
    .setHelpText('お名前・続柄・電話番号をご記入ください。');

  // 14. その他のご要望・ご質問（任意・長文）
  form.addParagraphTextItem()
    .setTitle('その他のご要望・ご質問');

  // 15. 個人情報の取り扱いへの同意（必須・越境移転の明示）
  var consent = form.addCheckboxItem();
  consent.setTitle('個人情報の取り扱いへの同意')
    .setHelpText(
      '本フォームに入力いただいた個人情報は、Google LLC（米国）が運営する\n' +
      'Google Forms のサーバを経由して NPO法人 nest が受信・保管します。\n' +
      '【利用目的】会員管理、会報誌の送付、行事のご案内\n' +
      '【保管期間】会員として在籍している期間\n' +
      '【第三者提供】法令に基づく場合を除き、行いません\n' +
      '米国サーバを経由することへの同意が難しい場合は、紙の申込書をご利用ください：\n' +
      PAPER_FORM_URL
    )
    .setRequired(true)
    .setChoices([consent.createChoice('上記に同意します')]);

  // 回答集約用スプレッドシートを作成して連携し、事務局管理列を追加する
  var ss = SpreadsheetApp.create('入会申込_回答');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();
  addManagementColumns_(ss);

  // 送信時トリガー（① 事務局通知 ② 申込者へ自動返信 ③ 受付状況の初期化）
  registerMembershipSubmitTrigger_(ss);
  // 「受付状況」を「完了」にしたときのトリガー（④ 会員ページの案内メール）
  registerMembershipDoneTrigger_(ss);

  // 出力
  var published = form.getPublishedUrl();
  Logger.log('================ 作成完了 ================');
  Logger.log('公開URL（回答用 / QR・共有用）: ' + published);
  Logger.log('埋め込みURL（サイト用）       : ' + published + '?embedded=true');
  Logger.log('編集URL                       : ' + form.getEditUrl());
  Logger.log('フォームID                    : ' + form.getId());
  Logger.log('回答スプレッドシートURL       : ' + ss.getUrl());
  Logger.log('通知先メール（担当者）        : ' + OFFICE_EMAIL);
  Logger.log('==========================================');
  Logger.log('→ 「公開URL」を河原さんに伝えてください（Phase C：QR・join.astro 実装へ）。');
  Logger.log('→ テーマカラー(#2D5A27)・ロゴは編集URLから手動設定してください（任意）。');
}

/**
 * 回答スプレッドシートのフォーム回答シートに、事務局管理列を追加する。
 */
function addManagementColumns_(ss) {
  var sheet = findResponseSheet_(ss);
  if (!sheet) return;
  var managed = [COL_STATUS, COL_FEE, 'nest登録日', '会員番号', COL_MEMO, COL_GUIDE_MAIL];
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  for (var i = 0; i < managed.length; i++) {
    if (headers.indexOf(managed[i]) === -1) {
      sheet.getRange(1, sheet.getLastColumn() + 1).setValue(managed[i]);
    }
  }
}

/**
 * フォームの回答シートを特定する（A1 が「タイムスタンプ」のシート）。
 */
function findResponseSheet_(ss) {
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    var a1 = sheets[i].getRange(1, 1).getValue();
    if (a1 === 'タイムスタンプ' || a1 === 'Timestamp') return sheets[i];
  }
  // 見つからなければ末尾シート（連携で追加されたシート）を返す
  return sheets.length ? sheets[sheets.length - 1] : null;
}

/**
 * スプレッドシート送信時トリガーを（重複しないように）登録する。
 */
function registerMembershipSubmitTrigger_(ss) {
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'onNestMembershipSubmit') {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
  ScriptApp.newTrigger('onNestMembershipSubmit')
    .forSpreadsheet(ss)
    .onFormSubmit()
    .create();
}

/**
 * 送信時に呼ばれる（Level 2 自動処理）：
 *   ① 事務局へ通知メール
 *   ② 申込者へ会費案内メール（自動返信）
 *   ③ スプレッドシートの「受付状況」を「未対応」に初期化
 */
function onNestMembershipSubmit(e) {
  var r = e.namedValues;
  var name  = (r['お名前（団体の場合は団体名）'] || [''])[0];
  var email = (r['メールアドレス'] || [''])[0];
  var type  = (r['会員区分'] || [''])[0];

  // --- ① 事務局への通知 ---
  var lines = Object.keys(r).map(function (k) { return k + '：' + r[k].join(', '); });
  MailApp.sendEmail(
    OFFICE_EMAIL,
    '【会員登録】' + name + ' 様（' + type + '）',
    '会員登録フォームに新しい送信がありました（新規の入会か、すでに会員の方の登録かは、名簿で確かめてください）。\n\n' + lines.join('\n') +
    '\n\nスプレッドシートで詳細を確認してください。'
  );

  // --- ② 申込者への会費案内（自動返信） ---
  if (email) {
    var fee = (type.indexOf('正会員') >= 0)
      ? '入会金 ¥1,000 ＋ 年会費 ¥2,000（初年度 ¥3,000、次年度以降 ¥2,000）'
      : '年会費 ¥2,000';
    MailApp.sendEmail(
      email,
      '【nest】会員登録を受け付けました',
      name + ' 様\n\n' +
      'NPO法人 nest の会員登録フォームをお送りいただき、ありがとうございます。\n' +
      '以下の内容で受け付けました。事務局で内容を確かめ、改めてご連絡いたします。\n\n' +
      '■ 会員区分：' + type + '\n\n' +
      '【会費について】\n' +
      'すでに会員の方は、入会金は不要です。年会費はこれまでどおりです。\n' +
      '新しく入会される方のお支払い金額：' + fee + '\n\n' +
      '【お支払い方法】\n' +
      '当面は現金でのお支払いをお願いしております。\n' +
      '事務局までご持参いただくか、行事の際にお渡しください。\n' +
      '（オンライン決済は今後対応予定です）\n\n' +
      'ご不明な点は事務局まで：' + OFFICE_TEL_LINE + '\n\n' +
      'NPO法人 nest',
      { name: MAIL_SENDER_NAME, replyTo: OFFICE_EMAIL }
    );
  }

  // --- ③ 受付状況を「未対応」に初期化 ---
  var sheet = e.range.getSheet();
  var row = e.range.getRow();
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var col = headers.indexOf(COL_STATUS) + 1;
  if (col === 0) {
    col = sheet.getLastColumn() + 1;
    sheet.getRange(1, col).setValue(COL_STATUS);
  }
  sheet.getRange(row, col).setValue('未対応');
}

/**
 * 通知先メールだけを後から確認・変更したいとき用。
 * OFFICE_EMAIL を本番アドレスに書き換えて保存すれば、次回以降の通知に反映されます。
 */
function setOfficeEmailOnly() {
  Logger.log('現在の通知先: ' + OFFICE_EMAIL);
  Logger.log('変更したい場合は OFFICE_EMAIL を編集して保存してください（フォーム再作成は不要）。');
}

/**
 * すでに公開しているフォームの文面だけを書き換える（フォームは作り直さない。URL も QR も変わらない）。
 *
 * 書き換えるのは、題・冒頭の説明・送信後の確認メッセージ・「会員区分」の説明の4か所。
 * 質問の題は変えないので、回答のスプレッドシートの列と自動返信はそのまま動く。
 *
 * 【使い方】フォームを作ったときと同じスクリプトのプロジェクトで、このファイルの中身を
 * 全部貼り替えて保存し、関数選択を「updateNestMembershipFormText」にして ▶実行。
 * 自動返信メールの文面は、保存した時点で新しいものに替わる。
 */
function updateNestMembershipFormText() {
  var form = findNestMembershipForm_();
  if (!form) {
    throw new Error(
      'フォームが見つかりません。フォームを作ったときと同じスクリプトのプロジェクトで実行してください。'
    );
  }

  form.setTitle(FORM_TITLE);
  form.setDescription(FORM_DESCRIPTION);
  form.setConfirmationMessage(FORM_CONFIRMATION);

  var helped = false;
  var items = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE);
  for (var i = 0; i < items.length; i++) {
    if (items[i].getTitle() === MEMBER_TYPE_TITLE) {
      items[i].asMultipleChoiceItem().setHelpText(MEMBER_TYPE_HELP);
      helped = true;
    }
  }

  Logger.log('題・説明・確認メッセージを書き換えました: ' + form.getPublishedUrl());
  Logger.log(helped
    ? '「会員区分」の説明も書き換えました。'
    : '「会員区分」の質問が見つからず、その説明は書き換えていません。編集画面で手で入れてください。');
}

/**
 * すでに公開しているフォームに、「お立場（正会員の方）」の質問を1つ足す（フォームは作り直さない。URL も QR も変わらない）。
 *
 * 会員ページの名簿を「家族（正会員）」「支援者（正会員）」「賛助会員」の3つに分けるための質問。
 * 「会員区分」のすぐ下に入る。回答の表には、右端に「お立場（正会員の方）」の列が1つ増える。
 * 何度実行しても、質問は1つしか入らない。
 *
 * 【使い方】このファイルの中身を全部貼り替えて保存し、関数選択を
 * 「addNestMembershipTachibaQuestion」にして ▶実行（OFFICE_EMAIL は元のアドレスのままにする）。
 */
function addNestMembershipTachibaQuestion() {
  var form = findNestMembershipForm_();
  if (!form) {
    throw new Error(
      'フォームが見つかりません。フォームを作ったときと同じスクリプトのプロジェクトで実行してください。'
    );
  }

  var items = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE);
  var typeIndex = -1;
  for (var i = 0; i < items.length; i++) {
    if (items[i].getTitle() === TACHIBA_TITLE) {
      Logger.log('「' + TACHIBA_TITLE + '」の質問は、もう入っています。何も変えていません。');
      return;
    }
    if (items[i].getTitle() === MEMBER_TYPE_TITLE) typeIndex = items[i].getIndex();
  }

  var item = form.addMultipleChoiceItem()
    .setTitle(TACHIBA_TITLE)
    .setHelpText(TACHIBA_HELP)
    .setChoiceValues(TACHIBA_CHOICES);

  if (typeIndex >= 0) {
    form.moveItem(item.getIndex(), typeIndex + 1);
    Logger.log('「会員区分」のすぐ下に、「' + TACHIBA_TITLE + '」の質問を足しました。');
  } else {
    Logger.log('「会員区分」の質問が見つからなかったので、いちばん下に足しました。編集画面で上へ動かしてください。');
  }
}

/**
 * 送信時トリガーがつながっているスプレッドシートから、フォームをたどって開く。
 */
function findNestMembershipForm_() {
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() !== 'onNestMembershipSubmit') continue;
    var ss = SpreadsheetApp.openById(triggers[i].getTriggerSourceId());
    var url = ss.getFormUrl();
    if (url) return FormApp.openByUrl(url);
  }
  return null;
}

// ══════════════════════════════════════════════════════════════════
// ④ 「受付状況」を「完了」にしたら、会員ページの案内メールを自動で送る
// ══════════════════════════════════════════════════════════════════
//
// 事務局が会員管理の画面で登録を済ませ、回答の表の「受付状況」を「完了」に書き換えると、
// その行の方へ「【nest】会員ページのご案内」が届く。送った結果は「案内メール」の列に残る。
//
//   - 「会費確認」の列に何か書いてあれば、「会費を確かにお受け取りしました。」の一文が入る
//     （新しく入会した方）。空なら入らない（すでに会員の方）。
//   - 「事務局メモ」に「重複」とあれば送らない（同じ方が二度送信したとき）。
//   - 「案内メール」の列がすでに埋まっている行には送らない（二重に送らないため）。
//     送り直したいときは、その行の「案内メール」を空にしてから「受付状況」を「完了」に入れ直す。
//
// 【すでに動いているフォームに足すとき】
//   回答の表の「拡張機能 → Apps Script」で、このファイルの中身を全部貼り替えて保存し、
//   関数選択を「setupNestMembershipDoneMail」にして ▶実行（一度だけ）。
//   OFFICE_EMAIL は、貼り替える前に入っていたアドレスのままにすること。
//   メールは、これを実行した人の Google アカウントから出る。

/**
 * 一度だけ実行する準備：
 *   - 「案内メール」の列を足す
 *   - いますでに「完了」になっている行に「送信済み（手作業）」と入れる（さかのぼって送らないため）
 *   - 表を書き換えたときに動くトリガーを付ける
 */
function setupNestMembershipDoneMail() {
  var ss = findNestMembershipSpreadsheet_();
  if (!ss) {
    throw new Error('回答の表が見つかりません。回答の表の「拡張機能 → Apps Script」から実行してください。');
  }
  var sheet = findResponseSheet_(ss);
  var cols = guideMailColumns_(sheet, true);
  if (!cols.status) {
    throw new Error('「' + COL_STATUS + '」の列が見つかりません。回答のシートを確かめてください。');
  }

  var last = sheet.getLastRow();
  var marked = 0;
  for (var row = 2; row <= last; row++) {
    var status = String(sheet.getRange(row, cols.status).getValue()).trim();
    var stamp = String(sheet.getRange(row, cols.guide).getValue()).trim();
    if (status === STATUS_DONE && !stamp) {
      sheet.getRange(row, cols.guide).setValue('送信済み（手作業）');
      marked++;
    }
  }

  registerMembershipDoneTrigger_(ss);

  Logger.log('準備ができました。これからは「' + COL_STATUS + '」を「' + STATUS_DONE + '」にすると案内メールが出ます。');
  Logger.log('すでに「完了」だった ' + marked + ' 行には「送信済み（手作業）」と入れました（メールは送っていません）。');
  Logger.log('会員からの返信の届け先（事務局）: ' + OFFICE_EMAIL);
}

/**
 * 表を書き換えたときのトリガーを（重複しないように）登録する。
 * メールを送るには権限が要るので、自動で付く onEdit ではなく、この形で付ける。
 */
function registerMembershipDoneTrigger_(ss) {
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'onNestMembershipStatusEdit') {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
  ScriptApp.newTrigger('onNestMembershipStatusEdit')
    .forSpreadsheet(ss)
    .onEdit()
    .create();
}

/**
 * 回答の表を探す。表に付いたスクリプトならその表、そうでなければ送信時トリガーの先。
 */
function findNestMembershipSpreadsheet_() {
  var active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'onNestMembershipSubmit') {
      return SpreadsheetApp.openById(triggers[i].getTriggerSourceId());
    }
  }
  return null;
}

/**
 * 見出しの行から、使う列の番号（1始まり。無ければ 0）を調べる。
 * create が true なら、「案内メール」の列が無いときに右端へ足す。
 */
function guideMailColumns_(sheet, create) {
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
    .map(function (h) { return String(h).trim(); });
  var cols = {
    status: headers.indexOf(COL_STATUS) + 1,
    fee: headers.indexOf(COL_FEE) + 1,
    memo: headers.indexOf(COL_MEMO) + 1,
    guide: headers.indexOf(COL_GUIDE_MAIL) + 1,
    name: headers.indexOf(COL_NAME) + 1,
    email: headers.indexOf(COL_EMAIL) + 1,
  };
  if (!cols.guide && create) {
    cols.guide = sheet.getLastColumn() + 1;
    sheet.getRange(1, cols.guide).setValue(COL_GUIDE_MAIL);
  }
  return cols;
}

/**
 * 表を書き換えたときに呼ばれる。「受付状況」が「完了」になった行へ案内メールを送る。
 */
function onNestMembershipStatusEdit(e) {
  if (!e || !e.range) return;
  var sheet = e.range.getSheet();
  var cols = guideMailColumns_(sheet, false);
  // 回答のシートでなければ何もしない
  if (!cols.status || !cols.email) return;

  // 書き換えた範囲に「受付状況」の列が入っていなければ何もしない
  var firstCol = e.range.getColumn();
  var lastCol = firstCol + e.range.getNumColumns() - 1;
  if (cols.status < firstCol || cols.status > lastCol) return;

  // 続けて書き換えたときに、同じ行へ二度送らないようにする
  var lock = LockService.getDocumentLock();
  lock.waitLock(20000);
  try {
    cols = guideMailColumns_(sheet, true);
    var firstRow = Math.max(e.range.getRow(), 2);
    var lastRow = e.range.getRow() + e.range.getNumRows() - 1;
    for (var row = firstRow; row <= lastRow; row++) {
      sendGuideMailForRow_(sheet, row, cols);
    }
  } finally {
    lock.releaseLock();
  }
}

/**
 * 1行ぶんの判定と送信。結果を「案内メール」の列に書く。
 */
function sendGuideMailForRow_(sheet, row, cols) {
  var value = function (col) {
    return col ? String(sheet.getRange(row, col).getValue()).trim() : '';
  };
  if (value(cols.status) !== STATUS_DONE) return;
  if (value(cols.guide)) return; // すでに送った（または送らないと決めた）行

  var stampCell = sheet.getRange(row, cols.guide);
  if (value(cols.memo).indexOf('重複') >= 0) {
    stampCell.setValue('送らない（重複）');
    return;
  }
  var email = value(cols.email);
  if (!email) {
    stampCell.setValue('送れません（メールアドレスなし）');
    return;
  }

  var mail = buildGuideMail_(value(cols.name), !!value(cols.fee), email);
  try {
    MailApp.sendEmail(email, mail.subject, mail.body, {
      name: MAIL_SENDER_NAME,
      replyTo: OFFICE_EMAIL,
    });
    var now = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy/MM/dd HH:mm');
    stampCell.setValue('送信 ' + now);
  } catch (err) {
    stampCell.setValue('送れませんでした（' + err.message + '）');
  }
}

/**
 * 案内メールの件名と本文。feeReceived が true なら、会費を受け取った一文を足す。
 * email は、ログインの画面に入れておくメールアドレス。
 */
function buildGuideMail_(name, feeReceived, email) {
  // リンクにメールアドレスを付けておくと、ログインの画面がアドレスの入った状態で開く
  var signInUrl = MEMBERS_SIGN_IN_URL + (email ? '?email=' + encodeURIComponent(email) : '');
  var body =
    name + ' 様\n\n' +
    'NPO法人 nest 事務局です。\n' +
    '会員登録フォームをお送りいただき、ありがとうございました。' +
    (feeReceived ? '会費を確かにお受け取りしました。' : '') + '\n' +
    '登録の手続きが済みましたので、会員ページをご利用いただけます。\n\n' +
    '■ ログインの方法\n' +
    '1. 次のページを開きます。\n' +
    '   ' + signInUrl + '\n' +
    '2. メールアドレスが入っていることを確かめて、\n' +
    '   「ログインリンクをメールで送る」を押します。\n' +
    '   （空のときは、このメールが届いたメールアドレスを入力します）\n' +
    '3. 届いたメールの中のリンクを、24時間以内に押します。\n' +
    '   パスワードは要りません。\n\n' +
    'メールが見当たらないときは、迷惑メールのフォルダもご確認ください。\n' +
    'ご不明な点は事務局まで：' + OFFICE_TEL_LINE + '\n\n' +
    'NPO法人 nest 事務局';
  return { subject: '【nest】会員ページのご案内', body: body };
}
