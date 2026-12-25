# Session 4: أول كود JavaScript

## هتطلع بإيه
زرار بيع حقيقي: المخزون بيقل، والإجمالي بيزيد.

## 1. ربط الملف

```html
<script src="script.js"></script>
```

قبل `</body>`. و `console.log()` بتطبع في الـ Console (`F12`).

## 2. Variables

```js
const ricePrice = 45;
let riceStock = 8;
riceStock = riceStock - 1;
```

`const` ما بيتغيرش، و `let` بيتغير.

| النوع | مثال |
|---|---|
| number | `45` |
| string | `"Rice"` |
| boolean | `true` |
| undefined | متغير من غير قيمة |
| null | فاضي عن قصد |

## 3. Conditions

```js
if (riceStock === 0) {
  console.log("Out of stock");
} else {
  console.log("Available");
}
```

`=` بتدي قيمة، و `===` بتقارن.

### Logical operators

| Operator | معناه |
|---|---|
| `&&` | الشرطين لازم يتحققوا |
| `!` | عكس الشرط |

ولو كفاية شرط واحد من الاتنين، بنستخدم `||`.

## 4. Loops

```js
for (let number = 1; number <= 5; number++) {
  console.log(number);
}
```

البداية، وبعدين الشرط، وبعدين الزيادة.

## 5. Function

```js
function sellRice() {
  riceStock = riceStock - 1;
}
```

بتشتغل لما نناديها، زي `onclick="sellRice()"`.

## لازم تقراه (عدّيناه في السيشن)
- [Variables](https://javascript.info/variables)
- [Loops: while and for](https://javascript.info/while-for): كمّل `while`.
- `switch` و ternary: دوّر عليهم في javascript.info.

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is the difference between `let` and `const`?
2. What is the difference between `=` and `===`?
3. What are the basic data types?
4. What is a loop?
5. What is the difference between `null` and `undefined`?
