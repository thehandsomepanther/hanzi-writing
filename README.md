# Hanzi Writing Quiz

A flashcard quiz for writing simplified Chinese characters from memory. It covers the 8,105 characters of the 通用规范汉字表 (the official table of standard simplified characters), ordered by frequency in sets of 100. Draw each character on a 米字格 grid, reveal the answer, and mark yourself. Getting 80 of a set right unlocks the next set.

It is a static site and an installable Progressive Web App. Once opened, it works offline.

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `hanzi-writing-quiz`. It can be public, or private on a plan that allows Pages for private repositories.
2. On the repository page, choose **Add file → Upload files**. Drag in everything inside this folder (`index.html`, `sw.js`, `manifest.webmanifest`, `README.md`, `.nojekyll`, and the `data` and `icons` folders), keeping the folder structure, and commit. GitHub does not unpack zip files, so upload the unzipped files.
   - `.nojekyll` is a hidden file. On a Mac, press Cmd+Shift+. in Finder to show it. The site works without it.
3. Go to **Settings → Pages**. Under **Build and deployment**, set the source to **Deploy from a branch**, choose `main` and `/ (root)`, and save.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/`.

All paths are relative, so the app works at a repository subpath or on a custom domain.

## Install it

- **iPhone or iPad (Safari):** Share → Add to Home Screen.
- **Android (Chrome):** menu → Install app, or use the Install app button on the home screen of the quiz.
- **Desktop Chrome or Edge:** the install icon in the address bar, or the Install app button.

## Progress and backups

Progress is stored in the browser on each device; there is no account or server. To move progress to another device, or to keep a copy, open **About the character list and sentences** at the bottom of the home screen and use **Export backup** and **Import backup**. Importing merges set by set and keeps whichever copy of each set was changed most recently.

On iPhone and iPad, an installed home-screen app keeps its own storage, separate from Safari. Use a backup to carry progress between them.

## Updating

If you change any file, edit `sw.js` and bump `VERSION` (for example to `"v2"`). Installed copies then download the new files the next time they open with a connection.

## Source files

The `src/` folder holds material the app was built from. Nothing in it is loaded by the app.

- `src/extra_sentences.tsv`: the roughly 1,150 example sentences written for this quiz, one per line as `character<TAB>sentence`. They fill gaps for common characters that Tatoeba has too few sentences for. A key can hold two characters when one sentence serves both, as with `鸳鸯`.
- `src/artifact-template.html`: the original version of the page, made to run as a claude.ai artifact. It keeps progress in the viewer's claude.ai account instead of the browser, and has a `__META__` placeholder where the build inserted the character counts.

## Sources and licenses

- Character list: 通用规范汉字表 (2013), State Council of the People's Republic of China.
- Character frequency: Jun Da, *Modern Chinese Character Frequency List*.
- Meanings and example words: [CC-CEDICT](https://cc-cedict.org/), CC BY-SA 4.0, and Jun Da's list.
- Example sentences: [Tatoeba](https://tatoeba.org/), CC BY 2.0 FR, via [Chinese-Example-Sentences](https://github.com/krmanik/Chinese-Example-Sentences), plus about 1,150 sentences written for this quiz.
- Sentence pinyin is generated automatically with pypinyin and jieba, and may pick the wrong reading for characters with several pronunciations.

Because the files in `data/` include material from CC-CEDICT, they are shared under **CC BY-SA 4.0**. If you modify and redistribute them, keep that license and credit the sources above.
