# Session 2: تنسيق الصفحة (CSS)

## هتطلع بإيه
نفس صفحة السوبرماركت، بألوان وكروت جنب بعض وفورم مترتب.

## 1. ربط الملف

```html
<link rel="stylesheet" href="style.css">
```

بيتكتب جوه `head`.

## 2. شكل القاعدة

```css
.product-card {
  background-color: white;
}
```

- **Selector:** بنختار مين (`.product-card`).
- **Property:** هنغيّر إيه (`background-color`).
- **Value:** القيمة (`white`).

| Selector | بيختار |
|---|---|
| `p` | كل عناصر p |
| `.card` | كل اللي عنده class اسمه card |
| `#products` | العنصر اللي id بتاعه products |
| `nav a` | اللينكات اللي جوه nav |
| `button:hover` | الزرار وإنت واقف عليه بالماوس |

لو قاعدتين اختلفوا: الأكثر تحديدًا بيكسب (id ثم class ثم element)، ولو متساويين يكسب اللي مكتوب تحت.

## 3. Box Model
من جوه لبرّه: **content** ثم **padding** ثم **border** ثم **margin**.

```css
* {
  box-sizing: border-box;
}

.product-card {
  width: 220px;
  padding: 16px;
  border: 1px solid #cbd2da;
  margin: 8px;
}
```

`border-box` بتخلي الـ `width` شامل الـ padding والـ border.

## 4. Flexbox

```css
.products-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
```

| Property | بتعمل إيه |
|---|---|
| `display: flex` | ترتّب أولاد العنصر |
| `flex-direction` | صف `row` أو عمود `column` |
| `justify-content` | المحاذاة على المحور الأساسي |
| `align-items` | المحاذاة على المحور التاني |
| `gap` | المسافة بين العناصر |
| `flex-wrap` | ينزل سطر جديد لو المكان خلص |

## 5. غلطات مشهورة
- نسيان النقطة قبل اسم الـ class.
- نسيان `;` في آخر السطر.
- كتابة `display: flex` على الابن بدل الأب.
- غلطة إملائية في الـ property. المتصفح بيتجاهلها من غير رسالة.

## 6. إزاي تدوّر على الغلط
**Inspect** ثم **Styles**: القاعدة المشطوبة أو اللي جنبها علامة تحذير فيها مشكلة.

## لازم تقراه (عدّيناه في السيشن)
- [Cascade and specificity](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts): مين يكسب لما القواعد تتعارض.
- [Box model](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model): كمّل `display: block` و `inline`.
- [Flexbox](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox): `flex-grow` و `flex-basis`.
- [position](https://developer.mozilla.org/en-US/docs/Web/CSS/position): `relative` و `absolute` و `fixed` و `sticky`.

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is the CSS box model?
2. What is the difference between padding and margin?
3. What is the difference between a class selector and an id selector?
4. What does `box-sizing: border-box` do?
5. What is the difference between `justify-content` and `align-items`?
