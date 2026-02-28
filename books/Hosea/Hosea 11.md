---
type: chapter
book: Hosea 
book_id: 28 
chapter: 11
verses: 12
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
## Chapter 11
"When Israel was a child, then I loved him, and called my son out of Egypt. ^1

They called to them, so they went from them.  They sacrificed to the Baals, and burned incense to engraved images. ^2

Yet I taught Ephraim to walk.  I took them by his arms; but they didn't know that I healed them. ^3

I drew them with cords of a man, with ties of love; and I was to them like those who lift up the yoke on their necks; and I bent down to him and I fed him. ^4

"They won't return into the land of Egypt; but the Assyrian will be their king, because they refused to repent. ^5

The sword will fall on their cities, and will destroy the bars of their gates, and will put an end to their plans. ^6

My people are determined to turn from me.  Though they call to the Most High, he certainly won't exalt them. ^7

"How can I give you up, Ephraim?  How can I hand you over, Israel?  How can I make you like Admah?  How can I make you like Zeboiim?  My heart is turned within me, my compassion is aroused. ^8

I will not execute the fierceness of my anger.  I will not return to destroy Ephraim:  for I am [[people/YHVH|God]], and not man; the [[people/YHVH|Holy One]] in the midst of you; and I will not come in wrath. ^9

They will walk after Yahweh, who will roar like a lion; for he will roar, and the children will come trembling from the west. ^10

They will come trembling like a bird out of Egypt, and like a dove out of the land of Assyria; and I will settle them in their houses," says Yahweh. ^11

Ephraim surrounds me with falsehood, and the house of Israel with deceit.  Judah still strays from [[people/YHVH|God]], and is unfaithful to the [[people/YHVH|Holy One]]. ^12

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