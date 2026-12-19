# How to Edit Your Portfolio (no coding needed)

Your website lives on GitHub. You can change anything right in your web browser, even on your phone.
Changes appear on the live site **1–2 minutes** after you save.

> Replace `USERNAME` below with your GitHub username.
> Your site: `https://USERNAME.github.io/`
> Your files: `https://github.com/USERNAME/USERNAME.github.io`

---

## Which file is which page?

| Page | File |
|---|---|
| Home | `index.html` |
| Multimedia VA | `multimedia-va.html` |
| ESL Teacher | `esl.html` |
| Executive Assistant | `executive-assistant.html` |
| HR & Recruitment | `hr-recruitment.html` |
| Client Relations | `client-relations.html` |
| Colors & fonts | `style.css` |
| Your photo | `assets/photo.jpg` |
| Downloadable CVs | `assets/cv-esl.jpg`, `assets/cv-executive.jpg`, `assets/cv-multimedia-va.pdf` |
| Portfolio images | `assets/samples/` |
| Locked student photos | `assets/private/` |

---

## 1. Change text (job, summary, skill, date…)

1. Go to your files on GitHub and click the page file (for example `esl.html`).
2. Click the **pencil icon ✏️** (top right, "Edit this file").
3. Press **Ctrl + F** and type a few words of the text you want to change.
4. Change only the words **between `>` and `<`**. Don't delete the `<tags>`.
   - ✅ `<h3>Online ESL Teacher-Tutor</h3>` → `<h3>Senior ESL Teacher</h3>`
5. Click the green **Commit changes…** button, then **Commit changes** again.
6. Wait 1–2 minutes and refresh your website.

**Tip:** To add a new bullet point, copy an existing `<li>…</li>` line, paste it below, and change the words.

---

## 2. Replace your photo or a CV

1. Name the new file **exactly** the same as the old one (for example `photo.jpg` or `cv-esl.jpg`).
2. On GitHub, open the `assets` folder → **Add file** → **Upload files**.
3. Drag in your file → **Commit changes**. It replaces the old one.

---

## 3. Add a new design or work sample

1. Save your image as a `.jpg` with a short name and no spaces, like `poster-coffee-shop.jpg`.
2. Upload it to `assets/samples` (Add file → Upload files).
3. Edit the page (for example `multimedia-va.html`) and find a line that starts with `<figure>`.
4. Copy that whole line, paste it right below, and change the file name and caption:

```html
<figure><img src="assets/samples/poster-coffee-shop.jpg" alt="Coffee shop poster" loading="lazy"><figcaption>Coffee Shop Poster</figcaption></figure>
```

5. Commit changes.

---

## 4. Add a new testimonial

Edit the page, press Ctrl + F, and search for `class="quote"`. Copy one whole block from
`<div class="quote">` down to its closing `</div>` (the 5 lines shown below), paste it below, and change the words:

```html
        <div class="quote">
          <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <blockquote>What the client said goes here.</blockquote>
          <div class="who"><img class="avatar" src="assets/testimonials/juan.jpg" alt="Juan Dela Cruz" loading="lazy"><div><strong>Juan Dela Cruz</strong><span>CEO, Company Name</span></div></div>
        </div>
```

**Their photo:** crop a square photo of the person's face, save it as `juan.jpg` (any short name), and upload it to
`assets/testimonials`. Use the same name in `src="assets/testimonials/juan.jpg"`.

**No photo?** Use their initials instead. Replace the `<img … >` part with `<div class="avatar">JD</div>`.

---

## 4b. Add or change an FAQ question

Edit the page, press Ctrl + F, and search for `faq-item`. Each question is one block:

```html
        <details class="faq-item">
          <summary>Your question here?</summary>
          <div class="faq-answer">Your answer here. Use <strong>bold</strong> for key words.</div>
        </details>
```

Copy a whole block, paste it below another one, change the words, and commit. The general FAQ is on the home page
(`index.html`); each role page has its own short FAQ.

---

## 5. Add a student photo (blurred for visitors, clear for you)

1. Open the **Photo Privacy Tool**: `https://USERNAME.github.io/tools/photo-privacy.html`
   (or double-click `tools/photo-privacy.html` on your computer).
2. Choose the photo, then drag boxes over the students' faces and names.
3. Type a file name and **your owner password**. Always use the same password.
4. Download both files:
   - the `.jpg` (blurred) → upload to `assets/samples`
   - the `.enc` (locked original) → upload to `assets/private`
5. The tool gives you a line to copy. Paste it into `esl.html` next to the other `<figure>` lines and change the caption.

Nothing is uploaded by the tool itself. It all happens on your computer.

---

### First-time setup (do this once)

The 9 classroom photos on the ESL page are already blurred. Their locked originals still need **your** password:

1. Open `tools/photo-privacy.html` and scroll to **"Lock several originals at once."**
2. Choose all 9 photos in `C:\Users\istine\portfolio-private\originals`.
3. Type your new owner password twice → **Lock and download all**.
4. Upload the 9 `.enc` files from your Downloads folder to `assets/private` on GitHub.

---

## 6. See the clear (unblurred) student photos

*(This works on the live website only, not when you open the files from your computer.)*


1. Open `https://USERNAME.github.io/esl.html#owner` **once** on your phone or computer.
2. A **"🔒 Show original photos"** button appears above your classroom photos. Click it and enter your password.
3. That device remembers you, so next time just open the ESL page normally.
   Visitors never see the button. Even if someone finds it, they can't unlock the photos without your password.
4. To remove the button from a device (for example a shared computer), click **"Hide owner button."**

**Keep your password safe.** If you forget it, the locked originals can't be opened. Your clear originals are also
saved on your computer in `C:\Users\istine\portfolio-private\originals`. Keep that folder; it is **not** online.

**Changing your password:** lock each original again with the new password using the Photo Privacy Tool
(no boxes needed, just download the `.enc`), and upload them to `assets/private`, replacing the old ones.

---

## 7. Made a mistake? Undo it

Every change is saved in history. On GitHub, open the file → click **History** → pick the version from before
your change → click **⋯** → **View file**, copy its content, edit the file, paste it in, and commit.
Or ask anyone familiar with GitHub to "revert the last commit."

---

## 8. Change the colors

Edit `style.css`. The colors are at the very top:

```css
--blush: #fdf2f5;       /* very light pink background */
--pink-soft: #f8d7e1;   /* light pink accents */
--pink: #e8a0b6;        /* borders / highlights */
--pink-deep: #b84d72;   /* links & buttons */
```

Change a color code (search "color picker" on Google to find codes) and commit.

**Night mode colors:** the website has a day/night button (☀/🌙) in the menu bar. Day colors are at the top of
`style.css` (above). Night colors are in the block that starts with `:root[data-theme="dark"]`
(search for `DAY / NIGHT MODE`). Change them the same way.

- Visitors start in **day mode**. If they press the button, the site remembers their choice on their device.
- The pink used for **text** is `--accent-text`; the pink used for **buttons** is `--pink-deep`. In night mode
  the text pink is lighter so it stays easy to read.
- Want the site to follow each visitor's phone or computer setting instead? Ask Claude, or search for
  "prefers-color-scheme".
