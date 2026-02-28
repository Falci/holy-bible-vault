---
type: chapter
book: Hosea 
book_id: 28 
chapter: 1
verses: 11
---
# Hosea 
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
The word of Yahweh that came to [[people/Hosea|Hosea]] the son of [[people/Beeri_2|Beeri]], in the days of [[people/Azariah_3|Uzziah]], [[people/Jotham_2|Jotham]], [[people/Ahaz|Ahaz]], and [[people/Hezekiah|Hezekiah]], kings of Judah, and in the days of [[people/Jeroboam_2|Jeroboam]] the son of [[people/Joash_4|Joash]], king of Israel. ^1

When Yahweh spoke at the first by [[people/Hosea|Hosea]], Yahweh said to Hosea, "Go, take for yourself a wife of prostitution and children of unfaithfulness; for the land commits great adultery, forsaking Yahweh." ^2

So he went and took [[people/Gomer_2|Gomer]] the daughter of [[people/Diblaim|Diblaim]]; and she conceived, and bore him a son. ^3

Yahweh said to him, "Call his name [[people/Jezreel_2|Jezreel]]; for yet a little while, and I will avenge the blood of Jezreel on the house of [[people/Jehu_2|Jehu]], and will cause the kingdom of the house of Israel to cease. ^4

It will happen in that day that I will break the bow of Israel in the valley of Jezreel." ^5

She conceived again, and bore a daughter.  Then he said to him, "Call her name Lo-Ruhamah{Lo-Ruhamah means "not loved."}; for I will no longer have mercy on the house of [[people/Jacob|Israel]], that I should in any way pardon them. ^6

But I will have mercy on the house of [[people/Judah|Judah]], and will save them by Yahweh their God, and will not save them by bow, sword, battle, horses, or horsemen." ^7

Now when she had weaned Lo-Ruhamah, she conceived, and bore a son. ^8

He said, "Call his name Lo-Ammi{Lo-Ammi means "not my people"}; for you are not my people, and I will not be yours. ^9

Yet the number of the children of Israel will be as the sand of the sea, which can't be measured nor numbered; and it will come to pass that, in the place where it was said to them, 'You are not my people,' they will be called 'sons of the living God.' ^10

The children of [[people/Judah|Judah]] and the children of [[people/Jacob|Israel]] will be gathered together, and they will appoint themselves one head, and will go up from the land; for great will be the day of Jezreel. ^11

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