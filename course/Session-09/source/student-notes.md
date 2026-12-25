# Session 9: TypeScript

## هتطلع بإيه
الـ compiler يمسك الأخطاء قبل ما تشغّل.

## 1. Types

```ts
let price: number = 45;
let name: string = "Rice";
let tags: string[] = [];
type Category = "Food" | "Drinks";
```

## 2. interface

```ts
interface Product {
  id: number;
  name: string;
  price: number;
  supplier?: string;
}
```

علامة `?` معناها إن الـ property اختيارية.

```ts
const label = product.supplier ?? "none";
```

## 3. Functions و classes

```ts
class Inventory {
  private salesTotal = 0;

  constructor(private products: Product[]) {}

  find(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
}
```

## 4. خد بالك
- `any` بتقفل الفحص، فما تستخدمهاش. لو النوع مش معروف استخدم `unknown`.
- الـ types بتتمسح بعد الـ compile، ومش بتفحص البيانات وقت التشغيل.

## لازم تقراه (عدّيناه في السيشن)
- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html): `readonly` و `implements`.

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. Why TypeScript?
2. interface vs type
3. any vs unknown
4. What does ? mean in a property?
5. Does TypeScript check types at run time?
