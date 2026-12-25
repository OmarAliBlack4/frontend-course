# Session 10: Angular و Components

## هتطلع بإيه
أول نسخة من **Supermarket Management System** بـ Angular.

## 1. أوامر أساسية

```
npm install
npm start
npx ng generate component header
```

## 2. Component

```ts
@Component({
  selector: 'app-header',
  templateUrl: './header.html',
})
export class Header {
  title = 'Al-Amana Supermarket';
}
```

- `selector`: اسم التاج اللي هتستخدمه.
- `imports`: أي component تاني محتاجه في الـ template.

## 3. عرض البيانات

```html
@for (product of products; track product.id) {
  <h3>{{ product.name }}</h3>
}
```

`track` إجبارية. في المشاريع الأقدم هتلاقي `*ngFor` و `*ngIf` بدل `@for` و `@if`.

## لازم تقراه (عدّيناه في السيشن)
- [Components](https://angular.dev/guide/components)
- [Control flow](https://angular.dev/guide/templates/control-flow)
- [NgModules](https://angular.dev/guide/ngmodules/overview): عشان لو المشروع في الشغل قديم.

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is a component?
2. What is a standalone component?
3. What is a selector?
4. Why track in @for?
5. What does the Angular CLI do?
