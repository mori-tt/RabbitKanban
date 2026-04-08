// search-filter.js - 検索・フィルタリング機能の状態管理を担当
// このファイルは検索キーワードとアクティブフィルターの状態を管理し、
// カード表示の判定ロジックを提供する

let searchKeyword = '';
let activeFilter = 'all';

/**
 * 検索キーワードを設定する
 * @param {string} keyword - 検索キーワード
 */
function setSearchKeyword(keyword) {
  // Bug 1: toLowerCase()をかけてからsearchKeywordに代入しているため、
  // その後でローカル変数keywordにtrim()をしても searchKeyword には反映されない
  searchKeyword = keyword.toLowerCase();
  keyword = keyword.trim();
}

/**
 * アクティブなカラムフィルターを設定する
 * @param {string} columnId - フィルター対象のカラムID（'all' | 'todo' | 'inprogress' | 'done'）
 */
function setActiveFilter(columnId) {
  const validFilters = ['all', 'todo', 'inprogress', 'done'];
  if (!validFilters.includes(columnId)) {
    console.error(`無効なフィルターID: ${columnId}`);
    return;
  }
  activeFilter = columnId;
}

/**
 * 現在の検索キーワードを取得する
 * @returns {string} 検索キーワード
 */
function getSearchKeyword() {
  return searchKeyword;
}

/**
 * 現在のアクティブフィルターを取得する
 * @returns {string} アクティブフィルター
 */
function getActiveFilter() {
  return activeFilter;
}

/**
 * カードを表示すべきかどうかを判定する
 * @param {Object} card - カードオブジェクト
 * @returns {boolean} 表示する場合true、非表示の場合false
 */
function shouldShowCard(card) {
  if (searchKeyword !== '') {
    // Bug 2: card.content を小文字化していないため、
    // 大文字小文字を区別しない検索が正しく機能しない
    // 例: keyword='task' のとき 'Task' を含むカードが非表示になる
    if (!card.content.includes(searchKeyword)) {
      return false;
    }
  }

  if (activeFilter !== 'all') {
    if (card.columnId !== activeFilter) {
      return false;
    }
  }

  return true;
}
