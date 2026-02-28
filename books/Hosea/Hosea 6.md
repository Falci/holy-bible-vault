---
type: chapter
book: Hosea 
book_id: 28 
chapter: 6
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
## Chapter 6
"Come, and let us return to Yahweh; for he has torn us to pieces, and he will heal us; he has injured us, and he will bind up our wounds. ^1

After two days he will revive us.  On the third day he will raise us up, and we will live before him. ^2

Let us acknowledge Yahweh.  Let us press on to know Yahweh. As surely as the sun rises, Yahweh will appear. He will come to us like the rain, like the spring rain that waters the earth." ^3

"Ephraim, what shall I do to you?  Judah, what shall I do to you? For your love is like a morning cloud, and like the dew that disappears early. ^4

Therefore I have cut them to pieces with the prophets; I killed them with the words of my mouth.  Your judgments are like a flash of lightning. ^5

For I desire mercy, and not sacrifice; and the knowledge of [[people/YHVH|God]] more than burnt offerings. ^6

But they, like [[people/Adam|Adam]], have broken the covenant. They were unfaithful to me, there. ^7

Gilead is a city of those who work iniquity; it is stained with blood. ^8

As gangs of robbers wait to ambush a man, so the company of priests murder in the way toward Shechem, committing shameful crimes. ^9

In the house of Israel I have seen a horrible thing. There is prostitution in Ephraim.  Israel is defiled. ^10

"Also, Judah, there is a harvest appointed for you, when I restore the fortunes of my people. ^11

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