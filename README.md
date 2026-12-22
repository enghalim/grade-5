# Grade 5

Free review games for Grade 5, with hints and explanations in Arabic.

| Subject | Folder | Content |
| --- | --- | --- |
| English grammar | `english/` | 15 lessons, 467 questions, mixed exam, mistakes round |

No build step and no server: open `index.html`, or host the folder on GitHub Pages.
Progress is saved only in each player's browser.

## Add questions
Edit `english/data.js`. Each line is one question, and `_` marks the gap:

- Choose: `sentence|answer|wrong;wrong;wrong|rule`
- Write: `sentence|word in brackets|accepted answer;another|rule`

`rule` is a code from that lesson's `R`, which holds its hint and explanation.
Add new questions at the end of a list, because saved progress follows their order.

## Add a subject
Create a folder with its own `index.html`, then add a link to it in the main `index.html`.

After changing `data.js`, raise the number in `data.js?v=2` in `english/index.html`, so browsers load the new questions.
