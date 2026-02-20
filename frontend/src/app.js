// HTMLの要素を取得
const input = document.getElementById('usernameInput');
const btn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error');

// ボタンがクリックされたときの処理 (asyncで非同期関数にする)
btn.addEventListener('click', async () => {
  const username = input.value.trim();
  if (!username) return;

  // 検索開始時に表示をリセット
  resultDiv.classList.add('hidden');
  errorDiv.classList.add('hidden');
  btn.textContent = '検索中...';
  btn.disabled = true;

  try {
    // 【重要】自分で作ったバックエンドAPIへリクエストを送る
    const response = await fetch(`http://localhost:3000/user/${username}`);
    
    // JSONデータに変換 (これも非同期処理)
    const json = await response.json();

    if (json.success) {
      // 成功した場合：取得したデータをHTMLに埋め込む
      const data = json.data;
      resultDiv.innerHTML = `
        <img src="${data.avatar_url}" alt="Avatar">
        <h2>${data.name || data.login}</h2>
        <p><strong>ID:</strong> @${data.login}</p>
        <p><strong>リポジトリ数:</strong> ${data.public_repos}</p>
        <p><strong>フォロワー数:</strong> ${data.followers}</p>
      `;
      resultDiv.classList.remove('hidden');
    } else {
      // 失敗した場合 (404エラーなど)
      errorDiv.textContent = json.message;
      errorDiv.classList.remove('hidden');
    }
  } catch (err) {
    // サーバーが動いていない場合などのエラー
    errorDiv.textContent = 'サーバーに接続できません。API(バックエンド)が起動しているか確認してください。';
    errorDiv.classList.remove('hidden');
  } finally {
    // 成功・失敗に関わらずボタンを元に戻す
    btn.textContent = '検索';
    btn.disabled = false;
  }
});