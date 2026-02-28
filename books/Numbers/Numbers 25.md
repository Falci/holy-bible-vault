---
type: chapter
book: Numbers 
book_id: 4 
chapter: 25
verses: 18
---
# Numbers 
---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```
---
## Chapter 25
Israel abode in Shittim; and the people began to play the prostitute with the daughters of [[people/Moab|Moab]]: ^1

for they called the people to the sacrifices of their gods; and the people ate, and bowed down to their gods. ^2

Israel joined himself to Baal Peor:  and the anger of Yahweh was kindled against Israel. ^3

Yahweh said to [[people/Moses|Moses]], Take all the chiefs of the people, and hang them up to Yahweh before the sun, that the fierce anger of Yahweh may turn away from Israel. ^4

[[people/Moses|Moses]] said to the judges of Israel, Kill you everyone his men who have joined themselves to Baal Peor. ^5

Behold, one of the children of [[people/Jacob|Israel]] came and brought to his brothers a Midianite woman in the sight of [[people/Moses|Moses]], and in the sight of all the congregation of the children of Israel, while they were weeping at the door of the tent of meeting. ^6

When [[people/Phinehas|Phinehas]], the son of [[people/Eleazar|Eleazar]], the son of [[people/Aaron|Aaron]] the priest, saw it, he rose up from the midst of the congregation, and took a spear in his hand; ^7

and he went after the man of [[people/Jacob|Israel]] into the pavilion, and thrust both of them through, the man of Israel, and the woman through her body.  So the plague was stayed from the children of Israel. ^8

Those who died by the plague were twenty-four thousand. ^9

Yahweh spoke to [[people/Moses|Moses]], saying, ^10

[[people/Phinehas|Phinehas]], the son of [[people/Eleazar|Eleazar]], the son of [[people/Aaron|Aaron]] the priest, has turned my wrath away from the children of [[people/Jacob|Israel]], in that he was jealous with my jealousy among them, so that I didn't consume the children of Israel in my jealousy. ^11

Therefore say, Behold, I give to him my covenant of peace: ^12

and it shall be to him, and to his seed after him, the covenant of an everlasting priesthood; because he was jealous for his [[people/YHVH|God]], and made atonement for the children of [[people/Jacob|Israel]]. ^13

Now the name of the man of Israel that was slain, who was slain with the Midianite woman, was [[people/Zimri|Zimri]], the son of [[people/Salu|Salu]], a prince of a fathers' house among the Simeonites. ^14

The name of the Midianite woman who was slain was [[people/Cozbi|Cozbi]], the daughter of [[people/Zur|Zur]]; he was head of the people of a fathers' house in Midian. ^15

Yahweh spoke to [[people/Moses|Moses]], saying, ^16

Vex the Midianites, and strike them; ^17

for they vex you with their wiles, with which they have deceived you in the matter of Peor, and in the matter of [[people/Cozbi|Cozbi]], the daughter of the prince of Midian, their sister, who was slain on the day of the plague in the matter of Peor. ^18

---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```