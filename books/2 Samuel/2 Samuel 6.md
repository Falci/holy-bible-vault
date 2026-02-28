---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 6
verses: 23
---
# 2 Samuel 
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
## Chapter 6
[[people/David|David]] again gathered together all the chosen men of Israel, thirty thousand. ^1

[[people/David|David]] arose, and went with all the people who were with him, from Baale Judah, to bring up from there the ark of [[people/YHVH|God]], which is called by the Name, even the name of Yahweh of Armies who sits [above] the cherubim. ^2

They set the ark of [[people/YHVH|God]] on a new cart, and brought it out of the house of [[people/Abinadab|Abinadab]] that was in the hill: and [[people/Uzzah|Uzzah]] and [[people/Ahio|Ahio]], the sons of Abinadab, drove the new cart. ^3

They brought it out of the house of [[people/Abinadab|Abinadab]], which was in the hill, with the ark of [[people/YHVH|God]]:  and [[people/Ahio|Ahio]] went before the ark. ^4

[[people/David|David]] and all the house of Israel played before Yahweh with all manner of [instruments made of] fir wood, and with harps, and with stringed instruments, and with tambourines, and with castanets, and with cymbals. ^5

When they came to the threshing floor of Nacon, [[people/Uzzah|Uzzah]] put forth [his hand] to the ark of [[people/YHVH|God]], and took hold of it; for the oxen stumbled. ^6

The anger of Yahweh was kindled against [[people/Uzzah|Uzzah]]; and [[people/YHVH|God]] struck him there for his error; and there he died by the ark of God. ^7

[[people/David|David]] was displeased, because Yahweh had broken forth on [[people/Uzzah|Uzzah]]; and he called that place Perez Uzzah, to this day. ^8

[[people/David|David]] was afraid of Yahweh that day; and he said, How shall the ark of Yahweh come to me? ^9

So [[people/David|David]] would not remove the ark of Yahweh to him into the city of David; but David carried it aside into the house of Obed-Edom the Gittite. ^10

The ark of Yahweh remained in the house of Obed-Edom the Gittite three months:  and Yahweh blessed Obed-Edom, and all his house. ^11

It was told king David, saying, Yahweh has blessed the house of Obed-Edom, and all that pertains to him, because of the ark of [[people/YHVH|God]].  David went and brought up the ark of God from the house of Obed-Edom into the city of David with joy. ^12

It was so, that, when those who bore the ark of Yahweh had gone six paces, he sacrificed an ox and a fattened calf. ^13

[[people/David|David]] danced before Yahweh with all his might; and David was girded with a linen ephod. ^14

So [[people/David|David]] and all the house of Israel brought up the ark of Yahweh with shouting, and with the sound of the trumpet. ^15

It was so, as the ark of Yahweh came into the city of David, that [[people/Michal|Michal]] the daughter of [[people/Saul|Saul]] looked out at the window, and saw king David leaping and dancing before Yahweh; and she despised him in her heart. ^16

They brought in the ark of Yahweh, and set it in its place, in the midst of the tent that [[people/David|David]] had pitched for it; and David offered burnt offerings and peace offerings before Yahweh. ^17

When [[people/David|David]] had made an end of offering the burnt offering and the peace offerings, he blessed the people in the name of Yahweh of Armies. ^18

He dealt among all the people, even among the whole multitude of Israel, both to men and women, to everyone a cake of bread, and a portion [of flesh], and a cake of raisins. So all the people departed everyone to his house. ^19

Then [[people/David|David]] returned to bless his household. [[people/Michal|Michal]] the daughter of [[people/Saul|Saul]] came out to meet David, and said, How glorious was the king of Israel today, who uncovered himself today in the eyes of the handmaids of his servants, as one of the vain fellows shamelessly uncovers himself! ^20

[[people/David|David]] said to [[people/Michal|Michal]], [It was] before Yahweh, who chose me above your father, and above all his house, to appoint me prince over the people of Yahweh, over Israel: therefore will I play before Yahweh. ^21

I will be yet more vile than this, and will be base in my own sight:  but of the handmaids of whom you have spoken, they shall honor me. ^22

[[people/Michal|Michal]] the daughter of [[people/Saul|Saul]] had no child to the day of her death. ^23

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