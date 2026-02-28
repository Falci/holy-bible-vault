---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 7
verses: 17
---
# 1 Samuel 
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
## Chapter 7
The men of Kiriath Jearim came, and fetched up the ark of Yahweh, and brought it into the house of [[people/Abinadab|Abinadab]] in the hill, and sanctified [[people/Eleazar_2|Eleazar]] his son to keep the ark of Yahweh. ^1

It happened, from the day that the ark abode in Kiriath Jearim, that the time was long; for it was twenty years: and all the house of Israel lamented after Yahweh. ^2

[[people/Samuel_2|Samuel]] spoke to all the house of Israel, saying, If you do return to Yahweh with all your heart, then put away the foreign gods and the Ashtaroth from among you, and direct your hearts to Yahweh, and serve him only; and he will deliver you out of the hand of the Philistines. ^3

Then the children of [[people/Jacob|Israel]] did put away the Baals and the Ashtaroth, and served Yahweh only. ^4

[[people/Samuel_2|Samuel]] said, "Gather all Israel to Mizpah, and I will pray for you to Yahweh." ^5

They gathered together to Mizpah, and drew water, and poured it out before Yahweh, and fasted on that day, and said there, "We have sinned against Yahweh."  [[people/Samuel_2|Samuel]] judged the children of [[people/Jacob|Israel]] in Mizpah. ^6

When the Philistines heard that the children of [[people/Jacob|Israel]] were gathered together at Mizpah, the lords of the Philistines went up against Israel.  When the children of Israel heard it, they were afraid of the Philistines. ^7

The children of [[people/Jacob|Israel]] said to [[people/Samuel_2|Samuel]], "Don't cease to cry to Yahweh our God for us, that he will save us out of the hand of the Philistines." ^8

[[people/Samuel_2|Samuel]] took a sucking lamb, and offered it for a whole burnt offering to Yahweh:  and Samuel cried to Yahweh for Israel; and Yahweh answered him. ^9

As [[people/Samuel_2|Samuel]] was offering up the burnt offering, the Philistines drew near to battle against Israel; but Yahweh thundered with a great thunder on that day on the Philistines, and confused them; and they were struck down before Israel. ^10

The men of Israel went out of Mizpah, and pursued the Philistines, and struck them, until they came under Beth Kar. ^11

Then [[people/Samuel_2|Samuel]] took a stone, and set it between Mizpah and Shen, and called the name of it Ebenezer, saying, Hitherto has Yahweh helped us. ^12

So the Philistines were subdued, and they came no more within the border of Israel:  and the hand of Yahweh was against the Philistines all the days of [[people/Samuel_2|Samuel]]. ^13

The cities which the Philistines had taken from Israel were restored to Israel, from Ekron even to Gath; and the border of it did Israel deliver out of the hand of the Philistines. There was peace between Israel and the Amorites. ^14

[[people/Samuel_2|Samuel]] judged Israel all the days of his life. ^15

He went from year to year in circuit to Bethel and Gilgal, and Mizpah; and he judged Israel in all those places. ^16

His return was to Ramah, for there was his house; and there he judged Israel:  and he built there an altar to Yahweh. ^17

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