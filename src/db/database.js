
export async function initDatabase(db) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL
    );
  `);
}

export async function addExpense(db, title, amount, category) {
  const date = new Date().toISOString().split('T')[0];

  const result = await db.runAsync(
    'INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)',
    [title, amount, category, date]
  );

  return result.lastInsertRowId;
}

export async function getFilteredExpenses(db, category, search) {
  let query = 'SELECT * FROM expenses WHERE 1=1';
  const params = [];

  if (category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }

  if (search.trim() !== '') {
    query += ' AND title LIKE ?';
    params.push('%' + search + '%');
  }

  query += ' ORDER BY id DESC';

  return await db.getAllAsync(query, params);
}
export async function updateExpense(db, id, title, amount, category) {
  await db.runAsync(
    'UPDATE expenses SET title = ?, amount = ?, category = ? WHERE id = ?',
    [title, amount, category, id]
  );
}
export async function deleteExpense(db, id) {
  await db.runAsync(
    'DELETE FROM expenses WHERE id = ?',
    [id]
  );
}
export async function getFilteredTotal(db, category, search) {
  let query = 'SELECT SUM(amount) AS total FROM expenses WHERE 1=1';
  const params = [];

  if (category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }

  if (search.trim() !== '') {
    query += ' AND title LIKE ?';
    params.push('%' + search + '%');
  }

  const result = await db.getFirstAsync(query, params);

  return result.total || 0;
}