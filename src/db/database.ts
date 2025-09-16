import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';



SQLite.DEBUG(true);
SQLite.enablePromise(true);


const DB_NAME = 'expenses.db';

let db: SQLiteDatabase | null = null;

export interface Expense {
  id?: number;
  amount: number;
  category: string;
  note?: string;
  date: string; // ISO string
}

export async function getDatabase() {
  if (db) return db;
  db = await SQLite.openDatabase({ name: DB_NAME, location: 'default' });
  await initDB(db);
  return db;
}

async function initDB(database: SQLiteDatabase) {
  await database.executeSql(`
CREATE TABLE IF NOT EXISTS expenses (
id INTEGER PRIMARY KEY AUTOINCREMENT,
amount REAL NOT NULL,
category TEXT NOT NULL,
note TEXT,
date TEXT NOT NULL
);
`);
}

export async function addExpense(amount: number, category: string, note?: string, date?: string) {
  const database = await getDatabase();
  const dateToSave = date ?? new Date().toISOString();
  const res = await database.executeSql(
    'INSERT INTO expenses (amount, category, note, date) VALUES (?,?,?,?);',
    [amount, category, note || '', dateToSave]
  );
  return res[0].insertId;
}


export async function getExpenses() {
  const database = await getDatabase();
  const resp = await database.executeSql('SELECT * FROM expenses ORDER BY date DESC;');
  const rows = resp[0].rows;
  const out: any[] = [];
  for (let i = 0; i < rows.length; i++) out.push(rows.item(i));
  return out;
}

export async function deleteExpenses() {
  const database = await getDatabase();
  await database.executeSql('DELETE FROM expenses;');
}


export async function importExpenses(expenses: Array<{ amount: number, category: string, note?: string, date?: string }>) {
  const database = await getDatabase();
  await database.transaction(async (transaction: any) => {
    for (const exp of expenses) {
      await transaction.executeSql('INSERT INTO expenses (amount, category, note, date) VALUES (?,?,?,?);', [exp.amount, exp.category, exp.note || '', exp.date || new Date().toISOString()]);
    }
  });
}

export async function getExpensesByCategory() {
  const database = await getDatabase();
  const resp = await database.executeSql('SELECT category, SUM(amount) as total FROM expenses GROUP BY category;');
  const rows = resp[0].rows;
  const out: Array<{ category: string, total: number }> = [];
  for (let i = 0; i < rows.length; i++) out.push(rows.item(i));
  return out;
}