# Source of the business guide and the user manual

`business-guide.html` and `user-manual.html` in the folder above are built from
here. Edit the text here, never in those two files: the next build overwrites them.

- `src/mod/`: what each screen does (section 3)
- `src/flow/`: step-by-step tasks (section 4)
- `src/sec/`: sections 1, 2 and 5, and the introductions
- `src/trouble/`: troubleshooting rows (section 6)
- `modules.py`: the list and order of screens
- `page.html`: the page around the text

The two pages share their text. The user manual is for RetailFlow's own team and
adds the platform console. Text for one page only goes between
`<!--manual-->…<!--/manual-->` or `<!--business-->…<!--/business-->`.

```
python3 check.py     # broken tags, unknown classes, dead links
python3 build.py     # writes both pages
python3 verify.py    # buttons, messages and permissions not found in the app
```

`verify.py` reads the app's code from `../../retailflow`, or from the path you
give it. It lists some false alarms, such as text the app puts together from
parts, so read its list rather than aiming for zero.

GitHub Pages doesn't publish folders whose names start with `_`. Keep that
name, and don't add a `.nojekyll` file to the site.
