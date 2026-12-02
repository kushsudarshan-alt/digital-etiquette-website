# Digital Etiquette Learning Website

**Course:** Web Technology Lab (34261107)  
**Project topic:** Digital Etiquette Learning Website  
**Student:** Sudarshan Kushwah  
**Enrollment No.:** BTTC26O1131  
**Programme/Section:** B.Tech. Computer Science and Technology, Section B

## Project overview
A responsive educational website that teaches practical online communication rules through six guidelines, interactive real-life scenarios, a five-question assessment and a feedback form.

## Pages
1. `index.html` — Home page and topic overview.
2. `rules.html` — Six digital etiquette guidelines with live search.
3. `scenarios.html` — Four interactive decision-making scenarios with feedback.
4. `quiz.html` — Five-question assessment with score calculation.
5. `feedback.html` — Validated feedback form. Demo submissions are stored only in the current browser's local storage.

## Technologies
- HTML5 semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`, `form`)
- External CSS, Flexbox, CSS Grid and responsive media queries
- JavaScript event handling, DOM manipulation, quiz scoring and validation
- XML structured learning resource: `data/etiquette_rules.xml`
- Browser local storage for theme preference and demo feedback

## How to run
1. Extract the project folder.
2. Open `index.html` in a modern web browser.
3. Use the navigation bar to visit all five pages.

No server or external library is required for the current version.

## XML validation
The XML file is intended to be well-formed. You can check it with an XML validator or run:

```bash
python -c "import xml.etree.ElementTree as ET; ET.parse('data/etiquette_rules.xml'); print('XML is well-formed')"
```

## GitHub upload
Create a new repository on GitHub, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Add Digital Etiquette Learning Website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/digital-etiquette-learning.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username and use the repository URL GitHub gives you.

## Suggested report order
1. Attached institute front page (use the official format supplied by the faculty)
2. Project source code
3. Screenshot of Home page — Fig. 1: Home page of Digital Etiquette Learning Website
4. Screenshot of Guidelines page — Fig. 2: Digital etiquette guidelines
5. Screenshot of Scenarios page — Fig. 3: Interactive real-life scenarios
6. Screenshot of Assessment page — Fig. 4: Digital etiquette quiz
7. Screenshot of Feedback page — Fig. 5: Feedback form with validation
8. XML file and a screenshot showing that it is well-formed

## Important submission note
The allocation PDF specifies at least five interconnected pages, at least four meaningful JavaScript features, DOM manipulation, form validation, an XML file, GitHub upload and screenshots of at least five pages. Capture your own screenshots after running the site. Do not use sample or fabricated screenshots as proof of execution.

## Limitations of this demo
The feedback form stores entries in the browser only; it does not send them to a teacher or database. The website is an educational project, not legal advice or a replacement for campus policies.
