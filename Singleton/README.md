# دیزاین پترن Singleton

توی پروژه‌ای چند بخش مختلف داریم که برای اتصال به دیتابیس از یک کلاس `Database` استفاده می‌کنن. هر بخش ممکنه به‌صورت مستقل یک instance جدید از این کلاس بسازه.

با زیاد شدن تعداد instanceها، مدیریت connectionها سخت‌تر میشه و منابع بیشتری مصرف می‌کنیم. در واقع بجای اینکه همه بخش‌های برنامه از یک connection مشترک استفاده کنن، هرکدوم دارن instance جداگونه‌ای می‌سازن.

از دیزاین پترن Singleton می‌تونیم کمک بگیریم. ایده اصلیش اینه که از یک کلاس فقط یک instance ساخته بشه و تمام بخش‌های برنامه برای دسترسی به اون، از یک نقطه مشخص استفاده کنن.

قبل از پیاده‌سازی، دیدن نمودار UML به درک بهتر کمک می‌کنه:

<img width="671" height="452" alt="Screenshot From 2026-12-27 21-03-00" src="https://github.com/user-attachments/assets/d76752a6-31da-4490-9db1-b7336328d266" />


برای پیاده‌سازی، اول constructor رو `private` می‌کنیم تا امکان ساخت مستقیم instance با `new` وجود نداشته باشه. بعد یک متد `static` به اسم `getInstance` می‌سازیم که وظیفه ساخت و برگردوندن instance رو بر عهده داره.

```typescript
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
```

حالا هر بخشی از برنامه که به `Database` نیاز داشته باشه، به این شکل ازش استفاده می‌کنه:

```typescript
const db1 = Database.getInstance();
const db2 = Database.getInstance();

db1.query("SELECT * FROM users");

console.log(db1 === db2); // true
```

توی این مثال، با اولین فراخوانی `getInstance` یک instance ساخته میشه. فراخوانی‌های بعدی همون instance قبلی رو برمی‌گردونن.
