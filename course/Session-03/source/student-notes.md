# Session 3: الموبايل و Bootstrap والنشر

## هتطلع بإيه
صفحة مظبوطة على الموبايل واللابتوب، ومنشورة على لينك تبعته لأي حد.

## 1. Responsive

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

```css
@media (max-width: 576px) {
  header { text-align: center; }
}
```

الـ media query قواعد بتشتغل بس لما الشرط يتحقق.

## 2. Bootstrap

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.3/css/bootstrap.min.css">
```

حطه قبل `style.css`.

| Class | بتعمل إيه |
|---|---|
| `container` | توسّط المحتوى |
| `row` و `col` | grid من 12 عمود |
| `col-6` | نص العرض |
| `row-cols-lg-4` | أربع عناصر في السطر على الشاشة الكبيرة |
| `g-3` | مسافة بين العناصر |
| `btn btn-success` | زرار أخضر |
| `form-control` | شكل حقل الإدخال |

## 3. Git و GitHub

| الأمر | بيعمل إيه |
|---|---|
| `git status` | إيه اللي اتغيّر |
| `git add .` | يجهّز التغييرات |
| `git commit -m "message"` | يحفظ نسخة على جهازك |
| `git push` | يرفعها على GitHub |

ما ترفعش أي password أو key.

## 4. النشر
في GitHub: Settings ثم Pages، و Deploy from a branch، و `main` و `/ (root)`.

## لازم تقراه (عدّيناه في السيشن)
- [Responsive design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design): الوحدات والصور.
- [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout): طريقة تانية للترتيب.
- [Bootstrap grid](https://getbootstrap.com/docs/5.3/layout/grid/): باقي الـ breakpoints.
- [About Git](https://docs.github.com/en/get-started/using-git/about-git)

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is responsive design?
2. What is a media query?
3. How does the Bootstrap grid work?
4. What is the difference between Git and GitHub?
5. What is the difference between commit and push?
