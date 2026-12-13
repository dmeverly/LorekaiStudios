# Lorekai Studios Website

## Description

Lorekai Studios LLC is a game design and publishing company, and this is their public-facing website.

## Editing the games

Each game's name, status, description, features and pictures are in `projects/project_library.json`. Edit the words
there and the menu, the street and the game's section all follow.

To add a game, copy a whole `{ ... }` block in that file (with a comma between blocks) and change:

| Field | What it is |
| --- | --- |
| `id` | Its link, like `#rave-alert`. Lowercase, with dashes. |
| `name`, `status`, `description`, `features` | The words on the page. |
| `theme` | Its colors: a class in section 6 of `assets/css/styles.css`. Add one for a new game. |
| `picture` | The big picture. `side` is `left` or `right`; `class` is its style in `styles.css`. |
| `building` | Its pixel-art building on the street. |
| `characters` | Optional: a row of small pictures under the features. |

The introduction at the top of the page and its search description also mention the games. Those are in `index.html`.

## Seeing it on your computer

Opening `index.html` by double-clicking won't show the games, because browsers don't let a page opened that way read
other files. Run this in the project folder, then open http://localhost:8000:

```sh
python3 -m http.server
```
