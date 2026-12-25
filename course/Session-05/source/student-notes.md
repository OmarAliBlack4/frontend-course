# Session 5: Functions و Arrays و Objects

## هتطلع بإيه
دالة بيع واحدة لأي عدد من المنتجات.

## 1. Function

```js
function add(a, b) {
  return a + b;
}

const addArrow = (a, b) => a + b;
```

## 2. Object

```js
const rice = { id: 1, name: "Rice", price: 45, stock: 8 };
console.log(rice.name);
```

## 3. Array

```js
const products = [rice];
console.log(products[0]);
console.log(products.length);
```

## 4. أهم methods

```js
products.find((product) => product.id === 1);
products.filter((product) => product.stock <= 2);
products.map((product) => product.name);
```

| الدالة | بترجّع |
|---|---|
| `find` | عنصر واحد |
| `filter` | كل المطابقين |
| `map` | قيمة جديدة لكل عنصر |

## لازم تقراه (عدّيناه في السيشن)
- [Function expressions](https://javascript.info/function-expressions)
- [Array methods](https://javascript.info/array-methods): `reduce` و `sort` و `splice`.
- [Copying objects](https://javascript.info/object-copy): الفرق بين القيمة والـ reference.
- [Closures](https://javascript.info/closure): بتتسأل في الإنترفيو.

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is a function?
2. What is the difference between `return` and `console.log`?
3. What is the difference between an array and an object?
4. What is the difference between `find` and `filter`?
5. What does `map` do?
