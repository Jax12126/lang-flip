# lang-flip

**Switch any website between Arabic and English with one click.**
No frameworks, no build tools. One small file.

- Swaps all the text on the page
- Flips the layout to right-to-left (RTL) for Arabic
- Translates placeholders, titles, alt text and more
- Remembers the visitor's choice for next time
- Picks Arabic automatically if the visitor's phone or browser is in Arabic
- Works with plain HTML: WordPress, Shopify themes, static sites, anything

🔗 **Live demo:** https://Jax12126.github.io/lang-flip/

---

## Quick start

**1. Add the script** at the bottom of your page, before `</body>`:

```html
<script src="lang-flip.js"></script>
```

**2. Write both languages on each element:**

```html
<h1 data-en="Welcome" data-ar="أهلاً وسهلاً">Welcome</h1>
```

**3. Add a button to switch:**

```html
<button data-lang-toggle data-en="العربية" data-ar="English">العربية</button>
```

That's it. 🎉

---

## More examples

**Placeholders and other attributes**: use `data-LANG-ATTRIBUTE`:

```html
<input data-en-placeholder="Your name" data-ar-placeholder="اسمك">
<img src="shop.jpg" data-en-alt="Our shop" data-ar-alt="متجرنا">
```

Supported attributes: `placeholder`, `title`, `alt`, `aria-label`, `value`, `content`.

**One button per language** instead of a toggle:

```html
<button data-lang-set="en">English</button>
<button data-lang-set="ar">العربية</button>
```

The active button gets `aria-pressed="true"`, so you can style it:

```css
[data-lang-set][aria-pressed="true"] { font-weight: bold; }
```

---

## Settings (optional)

Put this **before** loading `lang-flip.js`:

```html
<script>
  window.LangFlipConfig = {
    languages: ['ar', 'en'], // first one is the default
    remember: true,          // remember the visitor's choice
    detect: true             // use the browser language on first visit
  };
</script>
<script src="lang-flip.js"></script>
```

Arabic, Hebrew, Persian and Urdu are treated as right-to-left. You can add more languages too, like French: `languages: ['en', 'ar', 'fr']` with `data-fr="..."`.

---

## JavaScript API

```js
LangFlip.set('ar');   // switch to Arabic
LangFlip.toggle();    // go to the next language
LangFlip.get();       // 'ar' or 'en'
LangFlip.isRtl();     // true for Arabic
LangFlip.refresh();   // run again after adding new content to the page
```

Listen for changes:

```js
document.addEventListener('langchange', function (e) {
  console.log(e.detail.lang, e.detail.dir); // 'ar', 'rtl'
});
```

---

## Tips for a good RTL layout

lang-flip sets `dir="rtl"` on the page. Most layouts flip by themselves. To help the rest:

- Use `margin-inline-start` instead of `margin-left`
- Use `padding-inline-end` instead of `padding-right`
- Use `text-align: start` instead of `text-align: left`
- Flexbox and grid flip automatically

---

## Browser support

All modern browsers (Chrome, Safari, Firefox, Edge), on phones and computers.

## Contributing

Ideas, bug reports and pull requests are welcome. Please open an issue first for big changes.

## License

MIT © 2026 Marcel Noureddine
