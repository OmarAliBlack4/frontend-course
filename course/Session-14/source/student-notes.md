# Session 14: Reactive Forms

## هتطلع بإيه
إضافة وتعديل وحذف. البيانات لسه في الذاكرة وبتروح مع الـ refresh، وده هيتحل السيشن الجاية.

## 1. تعريف الفورم

```ts
form = inject(FormBuilder).nonNullable.group({
  name: ['', [Validators.required, Validators.minLength(2)]],
  price: [1, [Validators.required, Validators.min(1)]],
});
```

## 2. الـ template

```html
<form [formGroup]="form" (ngSubmit)="save()">
  <input formControlName="name">
  @if (form.controls.name.touched && form.controls.name.invalid) {
    <p>Name needs at least 2 characters</p>
  }
</form>
```

لازم `ReactiveFormsModule` في `imports`.

## 3. الحفظ

```ts
if (this.form.invalid) {
  this.form.markAllAsTouched();
  return;
}
const value = this.form.getRawValue();
```

`patchValue` بتملا جزء من الفورم، و `setValue` لازم كل الحقول.

## 4. خد بالك
الـ validation في الـ front-end للمستخدم بس. الـ API لازم يفحص تاني.

## لازم تقراه (عدّيناه في السيشن)
- [Reactive forms](https://angular.dev/guide/forms/reactive-forms)
- [Form validation](https://angular.dev/guide/forms/form-validation)

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. Reactive forms vs template-driven forms
2. What is a validator?
3. What does touched mean?
4. setValue vs patchValue
5. Is front-end validation enough?
