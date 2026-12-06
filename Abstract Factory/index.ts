interface Button {
  render(): void;
}

interface Checkbox {
  render(): void;
}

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

interface GUIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}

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
