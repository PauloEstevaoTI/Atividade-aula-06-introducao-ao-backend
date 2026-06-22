export class Name {
  constructor(public value: string) {
    if (value.trim().length < 3) throw new Error("Name must be at least 3");
  }
  static create(name: string): Name {
    return new Name(name.trim());
  }

  getValue(): Name {
    return this;
  }
}
