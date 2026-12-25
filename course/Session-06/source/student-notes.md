# Session 6: DOM و Events

## هتطلع بإيه
الكروت بتتعمل من البيانات، وبحث وفلترة.

## 1. اختيار وتعديل

```js
const message = document.querySelector("#message");
message.textContent = "Sold";
```

## 2. إنشاء عنصر

```js
const card = document.createElement("article");
card.className = "product-card";
list.append(card);
```

## 3. Events

```js
button.addEventListener("click", () => sellProduct(product));
search.addEventListener("input", renderProducts);
```

ادّي الدالة من غير `()`.

- **textContent و innerHTML:** الأولى بتكتب نص عادي، والتانية بتفسّره HTML، وده خطر مع بيانات المستخدم.
- **input و change:** `input` مع كل حرف، و `change` لما الاختيار يتأكد.
- **defer:** `<script defer src="script.js">` يشغّل الملف بعد ما الـ HTML يتقرا.
- **للبحث:** `text.trim().toLowerCase()` وبعدين `name.includes(text)`.

## 4. الفكرة الأهم
1. غيّر البيانات.
2. ارسم الواجهة من جديد.

## لازم تقراه (عدّيناه في السيشن)
- [Bubbling and capturing](https://javascript.info/bubbling-and-capturing)
- [Event delegation](https://javascript.info/event-delegation)

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is the DOM?
2. What is the difference between `textContent` and `innerHTML`?
3. What is an event listener?
4. What is the difference between the `input` and `change` events?
5. What does `defer` do?
