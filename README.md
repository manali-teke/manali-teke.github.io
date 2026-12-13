# Manali Teke: Academic Website

A minimalist academic website in the style of [al-folio](https://github.com/alshedivat/al-folio). It's plain HTML, CSS, and JavaScript, with no build step and no installs, and it runs for free on GitHub Pages.

**All of your content lives in one file: [`content.js`](content.js).** Every page reads from it, so updating the site means editing that file and nothing else.

| Tab | File | Shows |
|---|---|---|
| about | `index.html` | Name, photo, bio, news |
| publications | `publications.html` | Papers grouped by year, each with a summary, DOI, and BibTeX |
| research | `research.html` | One card per project; each card opens `project.html?id=...` with full details |
| experience | `experience.html` | Research and industry positions (DLR, NVIDIA) |
| teaching | `teaching.html` | Teaching, mentoring, and outreach |
| cv | `assets/files/Manali_Teke_CV.pdf` | Opens your PDF CV in a new tab |

Every page ends with a footer containing your contact icons, email, and last-updated date.

---

## 1. Publish on GitHub Pages (one time)

1. Create a **public** repository named **`YOUR-USERNAME.github.io`**.
2. Upload everything in this folder, including the hidden `.nojekyll` file. You can drag and drop in the browser with **Add file → Upload files**, or use git:
   ```bash
   git init && git add . && git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
   git push -u origin main
   ```
3. Go to **Settings → Pages**, choose **Deploy from a branch**, then select **main** and **/ (root)**, and click **Save**.
4. Your site will be live at `https://YOUR-USERNAME.github.io` within about a minute.
5. In each `.html` file, replace `YOUR-USERNAME` in the `og:url` line so link previews point to the right place.

Every time you push a change, the live site updates within a minute or two.

## 2. Preview on your computer

Double-click `index.html` to open it in your browser.

If a page comes up blank after an edit, `content.js` probably has a missing comma or quote. Press **F12 → Console** to see the line number.

---

## 3. Where to update things (all in `content.js`)

| I want to… | Edit |
|---|---|
| Add my photo | Save it as `assets/img/profile.jpg`, then set `profile.photo: "assets/img/profile.jpg"` |
| Change the text under my name | `profile.subtitle` |
| Change the text under my photo | `profile.photoCaption` |
| Edit my bio | `about.bio` (each string is one paragraph) |
| Change or remove the internship sentence | `about.seeking` (`""` hides it) |
| Add a news item | `news`: add a line at the **top** |
| Add a paper | `publications`: copy an entry and paste it at the top |
| Mark an under-review paper as accepted | Change `status: "review"` to `"published"`, and update `venue`, `year`, and `links.doi` |
| Add a research project | `research`: its card and detail page are created automatically |
| Link a paper to a project | Add the paper's `id` to the project's `papers` list |
| Add a job or internship | `experience` (newest first) |
| Add teaching or outreach | `teaching`, `outreach` |
| Update my CV | Replace `assets/files/Manali_Teke_CV.pdf` with the new PDF, keeping the same file name |
| Add Scholar, GitHub, or ORCID icons | `profile.links` (empty links are hidden) |
| Change the footer note | `contact` |
| Hide the dashed "add image" boxes | `settings.showPlaceholders: false` |
| Update the footer date | `settings.lastUpdated` |

### Templates to copy and paste

**News** (add at the top of `news`):
```js
{ date: "Jan 2027", text: "Our paper was accepted to <strong>CHI 2027</strong>!" },
```

**Publication** (add at the top of `publications`):
```js
{
  id: "teke2027chi",                     // unique, no spaces
  status: "published",                   // "published", "review", or "preprint"
  title: "Paper Title",
  authors: ["M. K. Teke", "A. Coauthor", "S. K. Kuttal"],
  venue: "Proceedings of the 2027 CHI Conference on Human Factors in Computing Systems",
  year: "2027",
  summary: "Two or three plain-language sentences about the problem, what you did, and what you found.",
  links: { doi: "https://doi.org/...", pdf: "assets/files/paper.pdf", code: "", slides: "", video: "" },
  bibtex: `@inproceedings{...}`          // optional; use backticks for multi-line text
},
```

**Research project:**
```js
{
  id: "project-name",
  title: "Project title",
  description: "One sentence shown on the card.",
  status: "2027 – present",
  image: "assets/img/project-name.png",
  problem: "Why this matters.",
  approach: ["What I built or did.", "How I studied it."],
  findings: ["The key result."],
  role: "Lead researcher",
  tags: ["HCI", "LLMs"],
  papers: ["teke2027chi"],
  links: { code: "", video: "" }
},
```

**Experience** (add at the top of `experience`):
```js
{ dates: "May – Aug 2027", role: "Research Intern", org: "Company Research, City",
  points: ["What you did and the impact it had."] },
```

### Formatting tips
- Simple HTML works in any text: `<em>`, `<strong>`, `<a href="...">`.
- To put a double quote inside text, write `\"`.
- An empty value (`""`) or an empty list (`[]`) is hidden.
- Link buttons the site recognizes: `pdf`, `doi`, `preprint`, `arxiv`, `code`, `demo`, `video`, `slides`, `poster`, `website`, `data`, `thesis`.

---

## 4. Pictures and files

| What | Put it in | Then set |
|---|---|---|
| Your photo (portrait, about 800×1000 px) | `assets/img/profile.jpg` | `profile.photo` |
| Project figures or screenshots (wide) | `assets/img/<project-id>.png` | the project's `image` |
| Paper PDFs, slides, posters | `assets/files/` | the paper's `links` |
| Updated CV | Replace `assets/files/Manali_Teke_CV.pdf` and keep the same name | Nothing else to change |

## 5. Placeholders still to fill in

Search `content.js` for `TODO`:
- [ ] Photo and project figures
- [ ] Google Scholar, GitHub, and ORCID links
- [ ] Your exact title at DLR
- [ ] Refined paper summaries (use your abstracts)
- [ ] Project findings, a thesis link, and a demo video (optional)
- [ ] `YOUR-USERNAME` in each HTML file's `og:url`

## 6. Changing the look

- **Accent color:** set `--theme` at the top of `assets/css/style.css`. For example, NC State red is `#CC0000`, and al-folio's original purple is `#B509AC`.
- **Fonts:** Roboto, loaded from Google Fonts in each `.html` file.
- **Icons:** [Font Awesome](https://fontawesome.com/icons) and [Academicons](https://jpswalsh.github.io/academicons/), loaded from a CDN.
- **Adding a tab:** copy `teaching.html`, change `data-page`, then add the tab to `TABS` and a render function in `assets/js/main.js`.

## 7. Custom domain (optional)

Go to **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.

---

## File structure

```
├── index.html            about
├── publications.html     publications
├── research.html         research (project cards)
├── project.html          one research project (project.html?id=...)
├── experience.html       experience
├── teaching.html         teaching
├── content.js            ← ALL YOUR CONTENT (edit this)
├── .nojekyll
└── assets/
    ├── css/style.css     design
    ├── js/main.js        builds the pages from content.js
    ├── img/              photo, figures, favicon
    └── files/            CV and paper PDFs
```

Design inspired by [al-folio](https://github.com/alshedivat/al-folio) (MIT License).
