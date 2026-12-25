# Session 8: Async و fetch

## هتطلع بإيه
المنتجات بتتحمّل من طلب، ومعاها loading و error.

## 1. async و await

```js
async function getProducts() {
  const response = await fetch("products.json");

  if (!response.ok) {
    throw new Error("Request failed");
  }

  return response.json();
}
```

الكود المتزامن بيتنفذ سطر ورا سطر. الغير متزامن (زي طلب الشبكة) بيخلص بعدين من غير ما يوقف الصفحة. و **Promise** نتيجة جاية: `pending` ثم `fulfilled` أو `rejected`.

## 2. التعامل مع الخطأ

```js
try {
  const products = await getProducts();
} catch (error) {
  console.error(error);
}
```

## 3. الحالات الأربعة
Loading، نجاح، فاضي، خطأ.

## 4. Status codes

| الكود | معناه |
|---|---|
| 200 | تمام |
| 201 | اتعمل |
| 400 | طلب غلط |
| 401 | مش مسجّل دخول |
| 404 | مش موجود |
| 500 | مشكلة في السيرفر |

## لازم تقراه (عدّيناه في السيشن)
- [Promise basics](https://javascript.info/promise-basics)
- [Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch): `POST` و headers.

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is the difference between synchronous and asynchronous code?
2. What is a Promise?
3. What does `await` do?
4. Does `fetch` reject on a 404?
5. What do the status codes 200, 404 and 500 mean?
