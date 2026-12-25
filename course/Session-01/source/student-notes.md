# Session 1: أول صفحة ويب (HTML)

## هتطلع بإيه
صفحة سوبرماركت فيها منتجين وفورم إضافة منتج.

## 1. الويب شغال إزاي
المتصفح بيطلب ملفات من السيرفر ويعرضها:
- **HTML:** المحتوى.
- **CSS:** الشكل.
- **JavaScript:** السلوك.

النهارده HTML بس، عشان كده الصفحة شكلها بسيط.

## 2. هيكل أي صفحة

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My page</title>
</head>
<body>
  <h1>Hello</h1>
</body>
</html>
```

- **Element:** عنصر، غالبًا له فتحة وقفلة: `<p>text</p>`.
- **Attribute:** معلومة إضافية جوه الفتحة: `href="page.html"`.
- `head` معلومات عن الصفحة، و `body` المحتوى اللي بيظهر.

## 3. أهم العناصر

| العنصر | بيستخدم في |
|---|---|
| `h1, h2, h3` | العناوين بالترتيب |
| `p` | فقرة |
| `a` | لينك |
| `img` | صورة، ومعاها `alt` |
| `button` | زرار |
| `header, nav, main, footer` | أجزاء الصفحة |
| `section` | قسم بموضوع |
| `article` | حاجة مستقلة زي منتج |

```html
<article>
  <img src="images/rice.svg" alt="Rice package" width="120">
  <h3>Rice 1 kg</h3>
  <p>Price: <strong>45 EGP</strong></p>
  <button type="button">Sell One Unit</button>
</article>
```

- **Semantic HTML:** عناصر اسمها بيقول وظيفتها (`header, nav, main, article`)، وده بيساعد قارئ الشاشة ومحركات البحث.
- **id و class:** الـ `id` ما يتكررش في الصفحة، والـ `class` ممكن تتحط على عناصر كتير.
- **alt:** نص بيوصف الصورة لقارئ الشاشة، وبيظهر لو الصورة ما اتحملتش.

## 4. الفورم

```html
<form>
  <label for="price">Price</label>
  <input id="price" name="price" type="number" min="1" required>
  <button type="submit">Save</button>
</form>
```

- `label for` لازم يساوي `id` الحقل.
- `name` اسم البيانات وقت الإرسال.
- `required` و `min` و `type` بيمنعوا إدخال غلط.
- `method` طريقة الإرسال: `get` البيانات بتظهر في الـ URL (للبحث)، و `post` بتتبعت في body الطلب (للإضافة). التأمين نفسه من HTTPS.

## 5. غلطات مشهورة
- مسار صورة غلط، فالصورة ما تظهرش.
- `id` متكرر.
- استخدام `div` لكل حاجة.
- نسيان `alt` أو `label`.

## 6. إزاي تدوّر على الغلط
كليك يمين على العنصر ثم **Inspect**. شوف الكود اللي المتصفح فاهمه. وافتح **Console** و **Network** بـ `F12` عشان تعرف لو ملف ما اتحملش.

## لازم تقراه (عدّيناه في السيشن)
- [Tables](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics): عرض بيانات في صفوف وأعمدة.
- [Forms](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms): باقي أنواع الحقول.
- [Accessibility](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML): إزاي الصفحة تبقى مفهومة للكل.
- [Lists](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Lists): عناصر `ul` و `ol` و `li`.

## أسئلة إنترفيو
الأسئلة بالإنجليزي زي ما هتتسأل. جهّز إجابتك بالعربي الأول، وبعدين قولها بإنجليزي بسيط. هنراجعها السيشن الجاية.
1. Is HTML a programming language?
2. What is semantic HTML, and why does it matter?
3. What is the difference between `id` and `class`?
4. Why do we add `alt` to an image?
5. What is the difference between GET and POST?
