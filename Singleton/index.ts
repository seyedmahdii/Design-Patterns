class Database {
  private static instance: Database;

  private constructor() {
    console.log("Database connected");
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }

    return Database.instance;
  }

  public query(sql: string): void {
    console.log(`Executing: ${sql}`);
  }
}

const db1 = Database.getInstance();
const db2 = Database.getInstance();

db1.query("SELECT * FROM users");

console.log(db1 === db2); // true
