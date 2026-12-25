# Session 7: الفورم والحفظ و Modules

## هتطلع بإيه
تضيف وتمسح منتجات، وتفضل موجودة بعد refresh.

## 1. الفورم

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const price = Number(priceInput.value);
});
```

`preventDefault` بتمنع الصفحة من الـ reload، فالبيانات ما تضيعش.

## 2. localStorage

```js
localStorage.setItem("data", JSON.stringify(data));
const data = JSON.parse(localStorage.getItem("data"));
```

`localStorage` بيفضل بعد قفل المتصفح، و `sessionStorage` بيخلص مع قفل التبويب.

```js
try {
  const data = JSON.parse(text);
} catch {
  // the text was broken: use default data
}
```

`try...catch` بتمسك الـ error بدل ما الكود يقف.

## 3. Modules

```js
export function saveData(data) {}
import { saveData } from "./storage.js";
```

```html
<script type="module" src="main.js"></script>
```

شغّل بـ Live Server.

## لازم تقراه (عدّيناه في السيشن)
- [localStorage](https://javascript.info/localstorage)
- [Modules](https://javascript.info/modules-intro)

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. Why do we use `preventDefault` on a form?
2. What is JSON?
3. What is the difference between `localStorage` and `sessionStorage`?
4. What is a module?
5. What does `try...catch` do?
