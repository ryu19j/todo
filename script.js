// DOM要素の取得
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const remainingCount = document.getElementById('remainingCount');

// TODOリストの配列
let todos = [];

// LocalStorageのキー
const STORAGE_KEY = 'todos';

// 初期化処理
function init() {
    loadTodos();
    renderTodos();
    updateCount();
}

// LocalStorageからTODOを読み込み
function loadTodos() {
    try {
        const storedTodos = localStorage.getItem(STORAGE_KEY);
        if (storedTodos) {
            todos = JSON.parse(storedTodos);
        }
    } catch (error) {
        console.error('LocalStorageからの読み込みに失敗しました:', error);
        todos = [];
    }
}

// LocalStorageにTODOを保存
function saveTodos() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
        console.error('LocalStorageへの保存に失敗しました:', error);
    }
}

// 新しいTODOを追加
function addTodo() {
    const text = todoInput.value.trim();

    // 空の入力チェック
    if (text === '') {
        alert('タスクを入力してください');
        return;
    }

    // 新しいTODOオブジェクトを作成
    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    // 配列に追加
    todos.push(todo);

    // 入力フィールドをクリア
    todoInput.value = '';

    // 保存と再描画
    saveTodos();
    renderTodos();
    updateCount();

    // 入力フィールドにフォーカス
    todoInput.focus();
}

// TODOを削除
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
    updateCount();
}

// 完了状態を切り替え
function toggleTodo(id) {
    const todo = todos.find(todo => todo.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
        updateCount();
    }
}

// TODOリストを描画
function renderTodos() {
    // リストをクリア
    todoList.innerHTML = '';

    // 各TODOアイテムを作成
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (todo.completed) {
            li.classList.add('completed');
        }

        // チェックボックス
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'todo-checkbox';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', () => toggleTodo(todo.id));

        // テキスト
        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = todo.text; // XSS対策: textContentを使用

        // 削除ボタン
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '削除';
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

        // 要素を組み立て
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);

        // リストに追加
        todoList.appendChild(li);
    });
}

// 残りのタスク数を更新
function updateCount() {
    const remaining = todos.filter(todo => !todo.completed).length;
    remainingCount.textContent = remaining;
}

// イベントリスナーの設定
addBtn.addEventListener('click', addTodo);

// Enterキーで追加
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// ページ読み込み時に初期化
init();
