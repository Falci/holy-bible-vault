---
type: chapter
book: Psalms 
book_id: 19 
chapter: 72
verses: 20
---
# Psalms 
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
## Chapter 72
<<By Solomon.>> [[people/YHVH|God]], give the king your justice; your righteousness to the royal son. ^1

He will judge your people with righteousness, and your poor with justice. ^2

The mountains shall bring prosperity to the people. The hills bring the fruit of righteousness. ^3

He will judge the poor of the people.  He will save the children of the needy, and will break the oppressor in pieces. ^4

They shall fear you while the sun endures; and as long as the moon, throughout all generations. ^5

He will come down like rain on the mown grass, as showers that water the earth. ^6

In his days, the righteous shall flourish, and abundance of peace, until the moon is no more. ^7

He shall have dominion also from sea to sea, from the River to the ends of the earth. ^8

Those who dwell in the wilderness shall bow before him. His enemies shall lick the dust. ^9

The kings of Tarshish and of the islands will bring tribute. The kings of Sheba and Seba shall offer gifts. ^10

Yes, all kings shall fall down before him.  All nations shall serve him. ^11

For he will deliver the needy when he cries; the poor, who has no helper. ^12

He will have pity on the poor and needy.  He will save the souls of the needy. ^13

He will redeem their soul from oppression and violence. Their blood will be precious in his sight. ^14

They shall live, and to him shall be given of the gold of Sheba. Men shall pray for him continually.  They shall bless him all day long. ^15

There shall be abundance of grain throughout the land. Its fruit sways like Lebanon.  Let it flourish, thriving like the grass of the field. ^16

His name endures forever.  His name continues as long as the sun. Men shall be blessed by him.  All nations will call him blessed. ^17

Praise be to Yahweh God, the [[people/YHVH|God of Israel]], who alone does marvelous deeds. ^18

Blessed be his glorious name forever!  Let the whole earth be filled with his glory!  Amen and amen. ^19

This ends the prayers by [[people/David|David]], the son of [[people/Jesse|Jesse]]. ^20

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