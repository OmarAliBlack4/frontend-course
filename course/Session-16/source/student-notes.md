# Session 16: الشغل مع .NET API

## هتطلع بإيه
المشروع بيتعامل مع الأخطاء زي مشروع حقيقي.

## 1. قبل ما تربط بأي API
اقرا في Swagger: المسار، والـ method، وشكل الطلب، وشكل الرد، والأخطاء الممكنة.

## 2. رسالة خطأ مفهومة

```ts
export function errorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'Cannot reach the server';
  }
  return error.error?.title ?? 'Something went wrong';
}
```

## 3. Loading

```ts
this.loading.set(true);
this.service
  .load()
  .pipe(finalize(() => this.loading.set(false)))
  .subscribe();
```

## 4. CORS
لو الـ Console قال `blocked by CORS policy`، الحل في الـ API (أو proxy وقت التطوير)، مش في كود Angular.

## 5. تبويب Network
أول مكان تبص فيه: الطلب راح فين، وبعت إيه، ورجع إيه.

## لازم تقراه (عدّيناه في السيشن)
- [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- [CORS in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/security/cors)
- [Request errors](https://angular.dev/guide/http/making-requests)

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is CORS?
2. Where do you fix a CORS error?
3. What is Swagger?
4. 400 vs 401 vs 403
5. What does status 0 mean?
