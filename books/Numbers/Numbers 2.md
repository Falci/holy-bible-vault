---
type: chapter
book: Numbers 
book_id: 4 
chapter: 2
verses: 34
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
## Chapter 2
Yahweh spoke to [[people/Moses|Moses]] and to [[people/Aaron|Aaron]], saying, ^1

"The children of [[people/Jacob|Israel]] shall encamp every man by his own standard, with the banners of their fathers' houses:  at a distance from the tent of meeting shall they encamp around it." ^2

Those who encamp on the east side toward the sunrise shall be of the standard of the camp of [[people/Judah|Judah]], according to their divisions: and the prince of the children of Judah shall be [[people/Nahshon|Nahshon]] the son of [[people/Amminadab|Amminadab]]. ^3

His division, and those who were numbered of them, were seventy-four thousand six hundred. ^4

Those who encamp next to him shall be the tribe of [[people/Issachar|Issachar]]: and the prince of the children of Issachar shall be [[people/Nethanel|Nethanel]] the son of [[people/Zuar|Zuar]]. ^5

His division, and those who were numbered of it, were fifty-four thousand four hundred. ^6

The tribe of [[people/Zebulun|Zebulun]]:  and the prince of the children of Zebulun shall be [[people/Eliab|Eliab]] the son of [[people/Helon|Helon]]. ^7

His division, and those who were numbered of it, were fifty-seven thousand four hundred. ^8

All who were numbered of the camp of [[people/Judah|Judah]] were one hundred eighty-six thousand four hundred, according to their divisions. They shall set out first. ^9

"On the south side shall be the standard of the camp of [[people/Reuben|Reuben]] according to their divisions.  The prince of the children of Reuben shall be [[people/Elizur|Elizur]] the son of [[people/Shedeur|Shedeur]]. ^10

His division, and those who were numbered of it, were forty-six thousand five hundred. ^11

"Those who encamp next to him shall be the tribe of [[people/Simeon|Simeon]]. The prince of the children of Simeon shall be [[people/Shelumiel|Shelumiel]] the son of [[people/Zurishaddai|Zurishaddai]]. ^12

His division, and those who were numbered of them, were fifty-nine thousand three hundred. ^13

"The tribe of [[people/Gad|Gad]]:  and the prince of the children of Gad shall be [[people/Eliasaph|Eliasaph]] the son of Reuel. ^14

His division, and those who were numbered of them, were forty-five thousand six hundred fifty. ^15

"All who were numbered of the camp of [[people/Reuben|Reuben]] were one hundred fifty-one thousand four hundred fifty, according to their armies. They shall set out second. ^16

"Then the tent of meeting shall set out, with the camp of the Levites in the midst of the camps.  As they encamp, so shall they set out, every man in his place, by their standards. ^17

"On the west side shall be the standard of the camp of [[people/Ephraim|Ephraim]] according to their divisions:  and the prince of the children of Ephraim shall be [[people/Elishama|Elishama]] the son of [[people/Ammihud|Ammihud]]. ^18

His division, and those who were numbered of them, were forty thousand five hundred. ^19

"Next to him shall be the tribe of [[people/Manasseh|Manasseh]]:  and the prince of the children of Manasseh shall be [[people/Gamaliel|Gamaliel]] the son of [[people/Pedahzur|Pedahzur]]. ^20

His division, and those who were numbered of them, were thirty-two thousand two hundred. ^21

"The tribe of [[people/Benjamin|Benjamin]]:  and the prince of the children of Benjamin shall be [[people/Abidan|Abidan]] the son of [[people/Gideoni|Gideoni]]. ^22

His army, and those who were numbered of them, were thirty-five thousand four hundred. ^23

"All who were numbered of the camp of [[people/Ephraim|Ephraim]] were one hundred eight thousand one hundred, according to their divisions. They shall set out third. ^24

"On the north side shall be the standard of the camp of [[people/Dan|Dan]] according to their divisions:  and the prince of the children of Dan shall be [[people/Ahiezer|Ahiezer]] the son of [[people/Ammishaddai|Ammishaddai]]. ^25

His division, and those who were numbered of them, were sixty-two thousand seven hundred. ^26

"Those who encamp next to him shall be the tribe of [[people/Asher|Asher]]: and the prince of the children of Asher shall be [[people/Pagiel|Pagiel]] the son of [[people/Ochran|Ochran]]. ^27

His division, and those who were numbered of them, were forty-one thousand and five hundred. ^28

"The tribe of [[people/Naphtali|Naphtali]]:  and the prince of the children of Naphtali shall be [[people/Ahira|Ahira]] the son of [[people/Enan|Enan]]. ^29

His division, and those who were numbered of them, were fifty-three thousand four hundred. ^30

"All who were numbered of the camp of [[people/Dan|Dan]] were one hundred fifty-seven thousand six hundred.  They shall set out last by their standards." ^31

These are those who were numbered of the children of [[people/Jacob|Israel]] by their fathers' houses.  All who were numbered of the camps according to their armies were six hundred three thousand five hundred fifty. ^32

But the Levites were not numbered among the children of [[people/Jacob|Israel]]; as Yahweh commanded [[people/Moses|Moses]]. ^33

Thus the children of [[people/Jacob|Israel]] did.  According to all that Yahweh commanded [[people/Moses|Moses]], so they encamped by their standards, and so they set out, everyone by their families, according to their fathers' houses. ^34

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