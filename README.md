# فصيح ولخبطة: Grade 5 review games

«من اللخبطة للفصاحة»

https://enghalim.github.io/grade-5/

Free review games for Grade 5, with hints and explanations in Arabic. Plain HTML, CSS and JavaScript: no server, no accounts, no tracking. Progress stays in each player's browser.

| Path | What it is |
| --- | --- |
| `subjects.js` | The list of subjects on the home page |
| `english/`, `arabic/` | One folder per subject: `data.js` holds its lessons and questions |
| `assets/app.js`, `assets/app.css`, `assets/camel.js`, `assets/map.js` | The game, design and character that every subject shares |
| `template/` | A small working subject to copy |
| `sw.js` | Keeps the site working without internet |
| `tools/release.mjs` | Checks all questions, updates totals and refreshes browser caches |

## Add a subject

1. Copy `template/` to a new folder, such as `math/`.
2. In its `data.js`, set `id` to the folder name and write the lessons. `lang`, `dir` and `voice` set the language of the questions.
3. In its `index.html`, `<html lang="ar-EG" dir="rtl">` gives the Arabic right-to-left page; use `<html lang="en" dir="ltr">` for a subject taught in English, such as `english/`. Also change the title and description, and delete the `noindex` line.
4. Add a line to `subjects.js`.
5. Run `node tools/release.mjs`, then commit and push.

## Question format

One question per line. `_` marks the gap; a question without `_` is asked as it is.

- `m` (choose): `sentence|answer|wrong;wrong;wrong|rule`
- `w` (write): `sentence|word in brackets, or empty|accepted answer;another|rule`

- `x` (find the mistake, optional): `sentence with the [wrong] word|answer|wrong;wrong|rule`

`rule` is a code in the lesson's `R`, which holds `[hint, explanation]`.
Add new questions at the end of a list and never reuse a lesson `id`, because saved progress follows their order.

Optional extras: `how` (steps: title, text, example), `demo` (solved examples), `paper` (writing or dictation practice) in a lesson; `texts` in the subject holds reading passages. A question may end with `|passage id|its own explanation`.
`strict:1` in a lesson makes typed answers need the exact hamza.
`e` (optional) lists the usual mistakes on the lesson card: `wrong|right`.
`late:[a,b]` in a lesson moves the first `a` choose questions and `b` write questions to the end of it.

Arabic text is in Egyptian Arabic and written to a girl. Words that change for a boy are listed in `MW` in `assets/app.js`.
