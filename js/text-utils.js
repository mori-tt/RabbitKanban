// text-utils.js - テキスト処理のユーティリティ関数を提供
// このファイルはHTMLエスケープと検索キーワードのハイライト表示を担当

/**
 * HTMLエスケープを行う
 * XSS対策のため、特殊文字をHTMLエンティティに変換
 *
 * @param {string} text - エスケープするテキスト
 * @returns {string} エスケープされたテキスト
 *
 * エスケープ対象:
 * - & → &amp;
 * - < → &lt;
 * - > → &gt;
 * - " → &quot;
 * - ' → &#039;
 *
 * 使用例:
 * const escaped = escapeHtml('<script>alert("XSS")</script>');
 * console.log(escaped); // '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;'
 *
 * 注意:
 * - highlightSearchText()内で使用
 * - XSS攻撃を防ぐため、必ずエスケープ処理を行う
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * テキスト内の検索キーワードをハイライト表示する
 * XSS対策のため、テキストをエスケープしてから<mark>タグで囲む
 *
 * @param {string} text - 元のテキスト
 * @param {string} keyword - ハイライトするキーワード
 * @returns {string} ハイライト処理後のHTML文字列
 *
 * 実装フロー:
 * 1. keywordが空の場合は元のテキストをエスケープして返す
 * 2. テキストをエスケープしてXSS対策
 * 3. 大文字小文字を区別せずにキーワードを検索
 * 4. 一致する部分を<mark>タグで囲む
 * 5. HTMLエスケープされたテキストを返す
 *
 * 使用例:
 * const highlighted = highlightSearchText('タスクを完了する', 'タスク');
 * console.log(highlighted); // '<mark>タスク</mark>を完了する'
 *
 * 注意:
 * - XSS対策のため、必ずテキストをエスケープしてから<mark>タグを追加
 * - 大文字小文字を区別しない検索を実現
 * - 元のテキストの大文字小文字は保持される
 */
function highlightSearchText(text, keyword) {
  // 1. keywordが空の場合は元のテキストをエスケープして返す
  if (!keyword || keyword.trim().length === 0) {
    // HTMLエスケープして返す（XSS対策）
    return escapeHtml(text);
  }

  // 2. テキストをエスケープしてXSS対策
  // escapeHtml()でHTMLタグをエスケープ
  const escapedText = escapeHtml(text);

  // 3. 大文字小文字を区別せずにキーワードを検索
  // 正規表現を使用して、大文字小文字を区別しない検索を実現
  // RegExp()コンストラクタでキーワードをエスケープして正規表現を作成
  // 'gi': g=グローバル検索（すべての一致を検索）、i=大文字小文字を区別しない
  const keywordEscaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(keywordEscaped, 'gi');

  // 4. 一致する部分を<mark>タグで囲む
  // replace()メソッドで一致する部分を<mark>タグで囲む
  // $&: 一致した文字列全体を表す（元のテキストの大文字小文字を保持）
  const highlighted = escapedText.replace(regex, '<mark>$&</mark>');

  // 5. HTMLエスケープされたテキストを返す
  return highlighted;
}
