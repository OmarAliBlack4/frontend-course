# Session 13: Routing

## هتطلع بإيه
المشروع بقى فيه أكتر من صفحة.

## 1. routes

```ts
export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductList },
  { path: 'products/:id', component: ProductDetails },
  { path: '**', component: NotFound },
];
```

`**` لازم يبقى آخر واحد.

## 2. العرض واللينكات

```html
<router-outlet />
<a routerLink="/products">Products</a>
<a [routerLink]="['/products', product.id]">{{ product.name }}</a>
```

`RouterOutlet` و `RouterLink` لازم في `imports`.

## 3. قراءة الـ id

```ts
provideRouter(routes, withComponentInputBinding())
```

```ts
id = input.required<string>();
```

القيمة string. في مشاريع تانية هتلاقي `ActivatedRoute`.

## لازم تقراه (عدّيناه في السيشن)
- [Routing](https://angular.dev/guide/routing)
- [Define routes](https://angular.dev/guide/routing/define-routes)
- [Read route state](https://angular.dev/guide/routing/read-route-state): `ActivatedRoute`.

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is a SPA?
2. routerLink vs href
3. How do you read a route parameter?
4. Why is the wildcard route last?
5. What is lazy loading?
