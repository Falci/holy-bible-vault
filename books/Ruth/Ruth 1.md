---
type: chapter
book: Ruth 
book_id: 8 
chapter: 1
verses: 22
---
# Ruth 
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
## Chapter 1
It happened in the days when the judges judged, that there was a famine in the land.  A certain man of Bethlehem Judah went to sojourn in the country of Moab, he, and his wife, and his two sons. ^1

The name of the man was [[people/Elimelech|Elimelech]], and the name of his wife [[people/Naomi|Naomi]], and the name of his two sons [[people/Mahlon|Mahlon]] and [[people/Chilion|Chilion]], Ephrathites of Bethlehem Judah.  They came into the country of Moab, and continued there. ^2

[[people/Elimelech|Elimelech]], [[people/Naomi|Naomi]]'s husband, died; and she was left, and her two sons. ^3

They took them wives of the women of Moab; the name of the one was [[people/Orpah|Orpah]], and the name of the other [[people/Ruth|Ruth]]: and they lived there about ten years. ^4

[[people/Mahlon|Mahlon]] and [[people/Chilion|Chilion]] died both of them; and the woman was left of her two children and of her husband. ^5

Then she arose with her daughters-in-law, that she might return from the country of Moab:  for she had heard in the country of Moab how that Yahweh had visited his people in giving them bread. ^6

She went forth out of the place where she was, and her two daughters-in-law with her; and they went on the way to return to the land of Judah. ^7

[[people/Naomi|Naomi]] said to her two daughters-in-law, Go, return each of you to her mother's house:  Yahweh deal kindly with you, as you have dealt with the dead, and with me. ^8

Yahweh grant you that you may find rest, each of you in the house of her husband.  Then she kissed them, and they lifted up their voice, and wept. ^9

They said to her, No, but we will return with you to your people. ^10

[[people/Naomi|Naomi]] said, Turn again, my daughters:  why will you go with me? have I yet sons in my womb, that they may be your husbands? ^11

Turn again, my daughters, go your way; for I am too old to have a husband.  If I should say, I have hope, if I should even have a husband tonight, and should also bear sons; ^12

would you therefore wait until they were grown? would you therefore stay from having husbands? nay, my daughters, for it grieves me much for your sakes, for the hand of Yahweh is gone forth against me. ^13

They lifted up their voice, and wept again:  and [[people/Orpah|Orpah]] kissed her mother-in-law, but [[people/Ruth|Ruth]] joined with her. ^14

She said, Behold, your sister-in-law is gone back to her people, and to her god:  return you after your sister-in-law. ^15

[[people/Ruth|Ruth]] said, "Don't entreat me to leave you, and to return from following after you, for where you go, I will go; and where you lodge, I will lodge; your people shall be my people, and your [[people/YHVH|God]] my God; ^16

where you die, will I die, and there will I be buried: Yahweh do so to me, and more also, if anything but death part you and me." ^17

When she saw that she was steadfastly minded to go with her, she left off speaking to her. ^18

So they two went until they came to Bethlehem.  It happened, when they were come to Bethlehem, that all the city was moved about them, and [the women] said, Is this [[people/Naomi|Naomi]]? ^19

She said to them, "Don't call me [[people/Naomi|Naomi]], call me [[people/Naomi|Mara]]; for the [[people/YHVH|Almighty]] has dealt very bitterly with me. ^20

I went out full, and Yahweh has brought me home again empty; why do you call me [[people/Naomi|Naomi]], seeing Yahweh has testified against me, and the [[people/YHVH|Almighty]] has afflicted me?" ^21

So [[people/Naomi|Naomi]] returned, and [[people/Ruth|Ruth]] the Moabitess, her daughter-in-law, with her, who returned out of the country of Moab: and they came to Bethlehem in the beginning of barley harvest. ^22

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