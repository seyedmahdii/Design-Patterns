# دیزاین پترن Abstract Factory

فرض کنید یک اپلیکیشن Cross-platform داریم که باید روی ویندوز و مک اجرا بشه. هر سیستم‌عامل کامپوننت‌های UI مخصوص خودش رو داره، مثل Button و Checkbox.

در نسخه‌های اولیه ممکنه برای ساخت هر کامپوننت از شرط‌های مختلف استفاده کنیم:

```typescript
if (os === "windows") {
  button = new WindowsButton();
  checkbox = new WindowsCheckbox();
} else {
  button = new MacButton();
  checkbox = new MacCheckbox();
}
```

اگه تعداد کامپوننت‌ها و سیستم‌عامل‌های پشتیبانی‌شده بیشتر بشه، کم‌کم شرط‌ها و وابستگی به کلاس‌های مختلف توی بخش‌های مختلف پروژه پخش می‌شن. اضافه کردن یک سیستم‌عامل جدید هم یعنی تغییر چندین قسمت از کد.

ایده **Abstract Factory** اینه که به‌جای ساخت مستقیم آبجکت‌ها، ساخت مجموعه‌ای از آبجکت‌های مرتبط رو به یک Factory بسپاریم. هر Factory مسئول ساخت یک خانواده از محصولات با ویژگی‌های سازگار با هم هست.

قبل از پیاده‌سازی، دیدن نمودار UML به درک بهتر کمک می‌کنه:

<img width="703" height="491" alt="Screenshot From 2026-12-06 18-20-50" src="https://github.com/user-attachments/assets/2985d603-6a9b-4586-bac5-647150a171b7" />


برای پیاده‌سازی، اول باید برای هر نوع محصول یک Interface تعریف کنیم:

```typescript
interface Button {
  render(): void;
}

interface Checkbox {
  render(): void;
}
```

بعد پیاده‌سازی‌های مختلف این Interfaceها رو می‌سازیم:

```typescript
class WindowsButton implements Button {
  render() {
    console.log("Windows Button");
  }
}

class MacButton implements Button {
  render() {
    console.log("Mac Button");
  }
}

class WindowsCheckbox implements Checkbox {
  render() {
    console.log("Windows Checkbox");
  }
}

class MacCheckbox implements Checkbox {
  render() {
    console.log("Mac Checkbox");
  }
}
```

حالا Abstract Factory رو تعریف می‌کنیم. این Interface مشخص می‌کنه هر Factory باید چه محصولاتی رو بسازه:

```typescript
interface GUIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}
```

برای هر سیستم‌عامل هم یک Concrete Factory پیاده‌سازی می‌کنیم:

```typescript
class WindowsFactory implements GUIFactory {
  createButton(): Button {
    return new WindowsButton();
  }

  createCheckbox(): Checkbox {
    return new WindowsCheckbox();
  }
}

class MacFactory implements GUIFactory {
  createButton(): Button {
    return new MacButton();
  }

  createCheckbox(): Checkbox {
    return new MacCheckbox();
  }
}
```

در نهایت کد اصلی برنامه فقط با Interfaceها کار می‌کنه و کاری به کلاس‌های واقعی نداره:

```typescript
class Application {
  constructor(private factory: GUIFactory) {}

  renderUI() {
    const button = this.factory.createButton();
    const checkbox = this.factory.createCheckbox();

    button.render();
    checkbox.render();
  }
}

const factory = new WindowsFactory();
const app = new Application(factory);

app.renderUI();
```

حالا اگه بخوایم نسخه مک رو اجرا کنیم، کافیه Factory رو تغییر بدیم و منطق اصلی برنامه نیازی به تغییر نداره.

استفاده از این پترن برای پروژه‌های کوچیک ممکنه فقط پیچیدگی و تعداد کلاس‌ها رو بیشتر کنه.

در واقع زمانی کاربرد داره که با چند خانواده از محصولات مرتبط سروکار داریم و می‌خوایم ساخت اون‌ها رو از منطق اصلی برنامه جدا کنیم.
