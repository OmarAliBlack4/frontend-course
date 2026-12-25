# Session 12: input و output و Services

## هتطلع بإيه
مشروع متقسّم زي مشاريع الشغل.

## 1. Service

```ts
@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly items = signal<Product[]>([]);
  readonly products = this.items.asReadonly();
}
```

وفي الـ component:

```ts
protected readonly service = inject(ProductService);
```

## 2. input و output

```ts
export class ProductCard {
  product = input.required<Product>();
  sell = output<number>();
}
```

```html
<app-product-card [product]="product" (sell)="service.sell($event)" />
```

البيانات نازلة من الأب، والأحداث طالعة من الابن.

## 3. في المشاريع الأقدم
`@Input()` و `@Output()` مع `EventEmitter`، والـ inject جوه الـ `constructor`.

## لازم تقراه (عدّيناه في السيشن)
- [Inputs](https://angular.dev/guide/components/inputs)
- [Outputs](https://angular.dev/guide/components/outputs)
- [Dependency injection](https://angular.dev/guide/di)

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is a service?
2. What is dependency injection?
3. providedIn root
4. How do parent and child components talk?
5. Why not put logic in the component?
