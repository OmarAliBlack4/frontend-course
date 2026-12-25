# Session 11: Signals و Bindings

## هتطلع بإيه
زرار بيع، وإجمالي، وبحث.

## 1. Signals

```ts
salesTotal = signal(0);

this.salesTotal.set(0);
this.salesTotal.update((total) => total + 45);
```

في الـ template بتقراها كده: `{{ salesTotal() }}`.

## 2. computed

```ts
visibleProducts = computed(() =>
  this.products().filter((p) => p.name.includes(this.search())),
);
```

## 3. Bindings

| الشكل | وظيفته |
|---|---|
| `{{ name }}` | يعرض نص |
| `[disabled]="stock === 0"` | يدي قيمة لـ property |
| `(click)="sell(product)"` | يسمع event |
| `[(ngModel)]` | ربط في الاتجاهين، محتاج `FormsModule` |

## 4. قاعدة مهمة
ما تعدّلش الـ object جوه الـ signal مباشرة. رجّع نسخة جديدة:

```ts
this.products.update((list) =>
  list.map((p) => (p.id === id ? { ...p, stock: p.stock - 1 } : p)),
);
```

## لازم تقراه (عدّيناه في السيشن)
- [Signals](https://angular.dev/guide/signals)
- [Binding](https://angular.dev/guide/templates/binding)
- [Event listeners](https://angular.dev/guide/templates/event-listeners)

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is a signal?
2. computed vs method in the template
3. [property] vs (event)
4. set vs update
5. What is two-way binding?
