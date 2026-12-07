# Terminal guide

Type `help` to open the compact command reference. Expand its utility and keyboard
sections for more details. Clicking an example fills the input; it does not
execute until you press Enter.

## Navigate

```text
ls /
cd ~/posts
ls ./
cd ../
cd "Contact"
cat "About Me"
find terminal
```

- `ls` lists directories; on a content page, use `ls ../` to list its parent.
- `cd` opens a section or page by path or title.
- `cat` opens a page by path or exact title.
- `find` and `grep` search titles, tags, URLs, and article text.
- `home` opens the homepage; `back` uses browser history.

Paths use `./` for the current location, `../` for the parent, and `~/` for the
site root. Quoted titles and escaped spaces are supported. Ambiguous matches
are shown as links rather than choosing a page silently.

## Keyboard

| Key | Action |
| --- | --- |
| Tab / Shift+Tab | Complete input or cycle through candidates |
| Up / Down | Browse history or move through open suggestions |
| Enter | Accept an active suggestion; press again to execute |
| Ctrl/Cmd + K | Focus and select the input |
| Escape | Close suggestions and clear the input |

Completion supports commands and arguments for `ls`, `cd`, and `cat`. Candidates
are also clickable. History keeps up to 100 commands in browser session storage.

## Reading and mobile

On content pages, **Read mode** hides terminal controls and gives the article a
more comfortable reading layout. **Back to console** restores the console UI.
Quick-command buttons allow touch navigation without typing; the terminal layout
adjusts to the mobile visual viewport when supported by the browser.

## Behavior

This is a website terminal, not a system shell. Commands cannot execute system
programs. `echo` prints locally and does not send messages. Navigation opens
generated pages, so command history persists within the session but previous
terminal output is not preserved across page loads.
