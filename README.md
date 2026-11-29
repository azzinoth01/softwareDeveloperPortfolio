# Software developer portfolio of Markus Dullnig

Source of my portfolio website, built with Jekyll and hosted on GitHub Pages.

- English: https://azzinoth01.github.io/softwareDeveloperPortfolio/
- German: https://azzinoth01.github.io/softwareDeveloperPortfolio/de/

A link with `?lang=de` or `?lang=en` also opens the page in that language.

## Where the content lives

| What | File |
| --- | --- |
| Intro, skills, education, contact | `_data/profile.yml` |
| Project cards and project facts | `_data/projects.yml` |
| Long project texts | `<Project>.markdown` (English) and `de/<Project>.markdown` (German) |
| Menu and button texts | `_data/i18n.yml` |
| Colours and layout | `assets/css/main.css` |
| Images | `assets/<Project>/` (`Image1.png` ...) |

The start page has three project sections. The `section` of a project in `_data/projects.yml` decides where its card is shown: `main` (Projects), `game` (More game projects) or `jam` (Game jam projects).

Every text exists once in English and once in German. Pages with the same `ref` in their header belong together, this is how the language switch finds the other version.

## Local preview

```
bundle exec jekyll serve
```

Then open http://localhost:4000/softwareDeveloperPortfolio/
