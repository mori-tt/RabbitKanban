// search-filter-handlers.js - 検索・フィルタリング機能のイベントハンドラーを担当
// このファイルは検索バー、フィルターボタン、クリアボタンのイベント処理を提供する

/**
 * 検索バーの入力イベントリスナーを設定する
 * デバウンス処理を使用して、入力が止まってから300ms後に検索を実行
 *
 * 実装フロー:
 * 1. 検索入力欄を取得（#searchInput）
 * 2. デバウンス用のタイマーIDを保持する変数を定義
 * 3. inputイベントリスナーを設定:
 *    - 既存のタイマーをクリア
 *    - 300ms後にhandleSearch()を呼び出すタイマーを設定
 *
 * 使用例:
 * setupSearchListener();
 * // 検索バーに文字を入力すると、300ms後に検索が実行される
 *
 * 注意:
 * - デバウンス処理により、ユーザーの入力が止まってから検索を実行
 * - これによりパフォーマンスを最適化（入力のたびに検索しない）
 * - タイマーIDはクロージャで保持される
 */
function setupSearchListener() {
  // 1. 検索入力欄を取得（#searchInput）
  const searchInput = document.querySelector('#searchInput');

  // 検索入力欄が見つからない場合はエラーを出して処理を中断
  if (!searchInput) {
    console.error('検索入力欄が見つかりません');
    return;
  }

  // 2. デバウンス用のタイマーIDを保持する変数を定義
  // クロージャで保持されるため、複数回のinputイベントで同じ変数を参照できる
  let debounceTimer = null;

  // 3. inputイベントリスナーを設定
  searchInput.addEventListener('input', (event) => {
    // 既存のタイマーをクリア
    // ユーザーが連続して文字を入力している場合、前のタイマーをキャンセル
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    // 300ms後にhandleSearch()を呼び出すタイマーを設定
    // ユーザーの入力が止まってから300ms後に検索を実行
    debounceTimer = setTimeout(() => {
      // 入力欄の値を取得してhandleSearch()を呼び出す
      const keyword = event.target.value;
      handleSearch(keyword);
    }, 300);
  });
}

/**
 * フィルターボタンのクリックイベントリスナーを設定する
 * すべてのフィルターボタンにクリックイベントリスナーを設定
 *
 * 実装フロー:
 * 1. すべてのフィルターボタンを取得（.filter-btn）
 * 2. 各ボタンにclickイベントリスナーを設定:
 *    - ボタンのdata-filter属性からフィルターIDを取得
 *    - handleFilter(filterId)を呼び出す
 *
 * 使用例:
 * setupFilterListeners();
 * // すべてのフィルターボタンにイベントリスナーが設定される
 *
 * 注意:
 * - この関数はアプリ初期化時に1度だけ呼ばれる
 * - 各ボタンに個別のイベントリスナーを設定
 */
function setupFilterListeners() {
  // 1. すべてのフィルターボタンを取得（.filter-btn）
  const filterButtons = document.querySelectorAll('.filter-btn');

  // フィルターボタンが見つからない場合はエラーを出して処理を中断
  if (filterButtons.length === 0) {
    console.error('フィルターボタンが見つかりません');
    return;
  }

  // 2. 各ボタンにclickイベントリスナーを設定
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // ボタンのdata-filter属性からフィルターIDを取得
      // 例: <button data-filter="todo"> → filterId = "todo"
      const filterId = button.dataset.filter;

      // handleFilter(filterId)を呼び出す
      handleFilter(filterId);
    });
  });
}

/**
 * 検索クリアボタンのクリックイベントリスナーを設定する
 * クリアボタンをクリックすると、検索キーワードをクリアして全カードを表示
 *
 * 実装フロー:
 * 1. クリアボタンを取得（#clearSearchBtn）
 * 2. clickイベントリスナーを設定:
 *    - setSearchKeyword('')で検索キーワードをクリア
 *    - 検索入力欄（#searchInput）の値を空文字列に設定
 *    - renderAllCards()で全カラムを再描画（すべてのカードを表示）
 *
 * 使用例:
 * setupClearSearchListener();
 * // クリアボタンをクリックすると検索がリセットされる
 *
 * 注意:
 * - 検索キーワードをクリアするだけでなく、入力欄の値もクリアすることでユーザー体験を向上
 * - renderAllCards()を呼び出すことで、すべてのカードを表示
 */
function setupClearSearchListener() {
  // 1. クリアボタンを取得（#clearSearchBtn）
  const clearButton = document.querySelector('#clearSearchBtn');

  // クリアボタンが見つからない場合はエラーを出して処理を中断
  if (!clearButton) {
    console.error('クリアボタンが見つかりません');
    return;
  }

  // 2. clickイベントリスナーを設定
  clearButton.addEventListener('click', () => {
    // setSearchKeyword('')で検索キーワードをクリア
    // search-filter.jsで定義されている関数を呼び出す
    setSearchKeyword('');

    // 検索入力欄（#searchInput）の値を空文字列に設定
    // ユーザーに視覚的なフィードバックを提供
    const searchInput = document.querySelector('#searchInput');
    if (searchInput) {
      searchInput.value = '';
    }

    // renderAllCards()で全カラムを再描画（すべてのカードを表示）
    // ui-renderer.jsで定義されている関数を呼び出す
    renderAllCards();
  });
}

/**
 * 検索処理を実行する
 * 検索キーワードを設定して全カラムを再描画
 *
 * @param {string} keyword - 検索キーワード
 *
 * 実装フロー:
 * 1. setSearchKeyword(keyword)で検索キーワードを設定
 * 2. renderAllCards()で全カラムを再描画
 *
 * 使用例:
 * handleSearch('タスク');
 * // 「タスク」を含むカードのみが表示される
 *
 * 注意:
 * - setSearchKeyword()内で小文字変換とtrim処理が行われる
 * - renderAllCards()内でshouldShowCard()が呼ばれ、表示判定が行われる
 */
function handleSearch(keyword) {
  // 1. setSearchKeyword(keyword)で検索キーワードを設定
  // search-filter.jsで定義されている関数を呼び出す
  // 内部で小文字変換とtrim処理が行われる
  setSearchKeyword(keyword);

  // 2. renderAllCards()で全カラムを再描画
  // ui-renderer.jsで定義されている関数を呼び出す
  // 内部でshouldShowCard()が呼ばれ、検索キーワードに基づいて表示判定が行われる
  renderAllCards();
}

/**
 * フィルター処理を実行する
 * アクティブフィルターを設定して全カラムを再描画
 * フィルターボタンのアクティブ状態も更新
 *
 * @param {string} filterId - フィルターID（'all' | 'todo' | 'inprogress' | 'done'）
 *
 * 実装フロー:
 * 1. setActiveFilter(filterId)でアクティブフィルターを設定
 * 2. すべてのフィルターボタンから.activeクラスを削除
 * 3. クリックされたボタンに.activeクラスを追加（視覚的フィードバック）
 * 4. renderAllCards()で全カラムを再描画
 *
 * 使用例:
 * handleFilter('todo');
 * // To Doカラムのカードのみが表示される
 *
 * 注意:
 * - setActiveFilter()内でバリデーションが行われる
 * - .activeクラスでボタンの視覚的フィードバックを提供
 * - renderAllCards()内でshouldShowCard()が呼ばれ、フィルター条件に基づいて表示判定が行われる
 */
function handleFilter(filterId) {
  // 1. setActiveFilter(filterId)でアクティブフィルターを設定
  // search-filter.jsで定義されている関数を呼び出す
  // 内部でバリデーションが行われる
  setActiveFilter(filterId);

  // 2. すべてのフィルターボタンから.activeクラスを削除
  // querySelectorAll()で全フィルターボタンを取得
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(button => {
    // .activeクラスを削除
    // これにより、すべてのボタンが非アクティブ状態になる
    button.classList.remove('active');
  });

  // 3. クリックされたボタンに.activeクラスを追加（視覚的フィードバック）
  // querySelector()でdata-filter属性が一致するボタンを取得
  const activeButton = document.querySelector(`.filter-btn[data-filter="${filterId}"]`);
  if (activeButton) {
    // .activeクラスを追加
    // これにより、クリックされたボタンがアクティブ状態になる
    activeButton.classList.add('active');
  }

  // 4. renderAllCards()で全カラムを再描画
  // ui-renderer.jsで定義されている関数を呼び出す
  // 内部でshouldShowCard()が呼ばれ、フィルター条件に基づいて表示判定が行われる
  renderAllCards();
}

/**
 * 検索・フィルター関連のすべてのイベントリスナーを設定する
 * アプリケーション起動時に1度だけ呼ばれる
 *
 * 実装の考え方:
 * - すべてのイベントリスナー設定関数を一箇所にまとめる
 * - アプリ初期化時に1度だけ呼ばれる
 * - イベントリスナーの設定を一元管理
 *
 * 使用例:
 * setupSearchFilterListeners();
 * // すべての検索・フィルター関連のイベントリスナーが設定される
 *
 * 注意:
 * - event-handler.jsのsetupEventListeners()から呼び出される
 */
function setupSearchFilterListeners() {
  // 検索バーのイベントリスナー設定
  setupSearchListener();

  // フィルターボタンのイベントリスナー設定
  setupFilterListeners();

  // クリアボタンのイベントリスナー設定
  setupClearSearchListener();
}
