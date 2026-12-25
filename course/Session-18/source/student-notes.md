# Session 18: Feature بطريقة الفريق

## هتطلع بإيه
feature كاملة، زي أي task في الشغل.

## 1. قبل ما تكتب كود
اقرا الـ task وشروط القبول، ولو فيه حاجة مش واضحة اسأل.

## 2. Git

```
git switch -c feature/low-stock
git add .
git commit -m "Add low stock page"
git push -u origin feature/low-stock
```

وبعدين Pull Request. قبل ما تفتحه راجع الـ diff بنفسك.

## 3. قراءة كود موجود
ابدأ من الـ route، وبعدين الـ component، وبعدين الـ service، وبعدين الطلب في Network.

## 4. لو حصل conflict
افتح الملف، واختار الصح بين `<<<<<<<` و `>>>>>>>`، وامسح العلامات، وجرّب، وبعدين commit.

## 5. مع الـ AI
اديله جزء الكود والمطلوب، ومن غير بيانات أو أسرار من الشغل، وما تدمجش سطر مش فاهمه.

## لازم تقراه (عدّيناه في السيشن)
- [Pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
- [Merge conflicts](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts)
- [Angular style guide](https://angular.dev/style-guide)

## أسئلة إنترفيو
جهّز الإجابة بالعربي، وبعدين قولها بإنجليزي بسيط.
1. What is a branch?
2. What is a Pull Request?
3. What is a merge conflict?
4. How do you start on an existing project?
5. How do you use AI in your work?
