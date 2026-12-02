# Personal Expense Tracker (Mobile Application Development - Practical 08)

During this lab session, we built **PersonalExpenseTracker**, a React Native (Expo) mobile application that implements local relational storage using **SQLite (`expo-sqlite`)**.

## Key Features & Implementation
- **Local Database Setup:** Configured `SQLiteProvider` in `app/_layout.tsx` and initialized an `expenses` relational table in `db/database.ts` (`id`, `title`, `amount`, `category`, and `date`) using `db.execAsync()`.
- **CRUD Operations:** Implemented parameterized SQL queries (`INSERT`, `SELECT`, `UPDATE`, `DELETE`) via `db.runAsync()` and `db.getAllAsync()` to add new expenses, tap cards to edit existing records, and delete entries with input validation.
- **Real-Time Filtering & Aggregation:** Built dynamic search-by-title and category filtering (`All`, `Food`, `Transport`, `Bills`, `Other`) alongside a real-time summary card calculated using SQL `SUM` and `WHERE` clauses (`db.getFirstAsync()`).
- **UI & Styling:** Designed a responsive interface in `app/index.tsx` using `StyleSheet`, `FlatList`, and horizontal `ScrollView` category chips matching the lab UI specifications.