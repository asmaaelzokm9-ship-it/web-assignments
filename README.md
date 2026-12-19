# web-assignments

أسايمنتس مادة **Web Programming** (HTML / CSS / JavaScript) — كل أسايمنت في فولدر لوحده، وكل فولدر فيه ملفاته كاملة.

## المحتويات

| الفولدر | إيه اللي بيوضّحه | الصفحة اللي تتفتح |
| --- | --- | --- |
| `00-hw0-welcome` | HW0: صفحة HTML بسيطة — عنوان، فقرات، صورة | `00-hw0-welcome/index.html` |
| `01-newspaper` | صفحة جريدة بتنسيق داخلي `<style>`، وألوان بأربع طرق مختلفة (اسم اللون، `hsl()`، `#hex`، `rgb()`) | `01-newspaper/newspaper.html` |
| `02-listicle` | صفحة listicle بملف CSS خارجي، صورة `SVG` مضمّنة، وروابط خارجية | `02-listicle/listicle.html` |
| `03-portfolio-navbar` | `CSS Grid` و`media queries` في صفحة الـ portfolio، وشريط تنقل متجاوب مع زرار hamburger في `navbar.html` + `navbar.js` | `03-portfolio-navbar/portfolio.html`<br>`03-portfolio-navbar/navbar.html` |
| `04-compass-game` | لعبة الكومباس: `display: table` و`table-cell`، أزرار بتغيّر حالة العناصر، واستخدام `disabled` | `04-compass-game/compassGame.html` |
| `05-form-validation` | فورم تسجيل بيتحقّق من المدخلات بالـ JavaScript قبل الإرسال | `05-form-validation/signupValidation.html` |

## إزاي تشوفي الصفحات

كل الملفات static — مفيش build ولا مكتبات خارجية.

**أسهل طريقة:** حمّلي الريبو (Code → Download ZIP) وافتحي ملف الـ HTML بالدبل كليك، هيفتح في المتصفح على طول.

**أو من فولدر المشروع على جهازك:**

```bash
python -m http.server 8000
```

وبعدين افتحي `http://localhost:8000` في المتصفح.

**أو في VS Code:** كليك يمين على الملف → *Open with Live Server*.

## ملاحظة عن المسارات

كل ملفات الـ CSS والـ JS والصور جوّه فولدر الأسايمنت نفسه، والمسارات بينها نسبية (`css/listicle-style.css`، `navbar.css`)، فالفولدرات تنقل زي ما هي من غير ما تفتح حاجة.
