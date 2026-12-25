# Session 17: Login و JWT و Guards

## هتطلع بإيه
login، وصلاحيات مختلفة للـ admin والـ cashier.

## 1. الفكرة
1. المستخدم يبعت email و password.
2. السيرفر يرجّع token.
3. كل طلب بعد كده معاه الـ token.

## 2. interceptor

```ts
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(AuthService).user()?.token;
  const outgoing = token
    ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : request;
  return next(outgoing);
};
```

```ts
provideHttpClient(withInterceptors([authInterceptor]))
```

## 3. guard

```ts
export const authGuard: CanActivateFn = () =>
  inject(AuthService).user() ? true : inject(Router).createUrlTree(['/login']);
```

```ts
{ path: 'products', component: ProductList, canActivate: [authGuard] }
```

## 4. خد بالك
- الـ guard وإخفاء الأزرار للشكل بس. الحماية الحقيقية في السيرفر.
- أي حد يقدر يقرا محتوى الـ JWT، فما تحطش فيه أسرار.

## لازم تقراه (عدّيناه في السيشن)
- [Interceptors](https://angular.dev/guide/http/interceptors)
- [Route guards](https://angular.dev/guide/routing/route-guards)
- [Introduction to JWT](https://www.jwt.io/introduction)

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. Authentication vs authorization
2. What is a JWT?
3. What is an interceptor?
4. What is a route guard?
5. Are guards enough for security?
