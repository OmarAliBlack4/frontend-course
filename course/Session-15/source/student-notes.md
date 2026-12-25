# Session 15: HttpClient و RxJS

## هتطلع بإيه
المشروع بيقرا ويكتب من API.

## 1. الإعداد

```ts
providers: [provideHttpClient()]
```

## 2. الطلبات

```ts
private readonly http = inject(HttpClient);

load() {
  return this.http.get<ProductDto[]>('/api/products').pipe(
    map((list) => list.map(fromDto)),
    tap((products) => this.items.set(products)),
  );
}
```

```ts
this.service.load().subscribe({
  error: () => this.error.set('Could not load products'),
});
```

من غير `subscribe` مفيش طلب بيتبعت.

## 3. CRUD

| العملية | method |
|---|---|
| قراءة | `get` |
| إضافة | `post` |
| تعديل | `put` |
| حذف | `delete` |

## 4. proxy
`proxy.conf.json` بيوجّه `/api` للسيرفر وقت التطوير. بعد أي تعديل فيه أعد `npm start`.

## لازم تقراه (عدّيناه في السيشن)
- [HttpClient](https://angular.dev/guide/http)
- [Making requests](https://angular.dev/guide/http/making-requests)
- [RxJS overview](https://rxjs.dev/guide/overview): اقرا Observable و Operators بس.

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. Observable vs Promise
2. What happens if you do not subscribe?
3. What is a DTO?
4. POST vs PUT
5. What do map and tap do?
