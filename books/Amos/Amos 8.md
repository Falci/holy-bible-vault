---
type: chapter
book: Amos 
book_id: 30 
chapter: 8
verses: 14
---
# Amos 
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
## Chapter 8
Thus the Lord Yahweh showed me:  behold, a basket of summer fruit. ^1

He said, "[[people/Amos|Amos]], what do you see?"  I said, "A basket of summer fruit."  Then Yahweh said to me, "The end has come on my people Israel.  I will not again pass by them any more. ^2

The songs of the temple will be wailings in that day," says the Lord Yahweh.  "The dead bodies will be many. In every place they will throw them out with silence. ^3

Hear this, you who desire to swallow up the needy, and cause the poor of the land to fail, ^4

Saying, 'When will the new moon be gone, that we may sell grain? And the Sabbath, that we may market wheat, making the ephah small, and the shekel large, and dealing falsely with balances of deceit; ^5

that we may buy the poor for silver, and the needy for a pair of shoes, and sell the sweepings with the wheat?'" ^6

Yahweh has sworn by the pride of Jacob, "Surely I will never forget any of their works. ^7

Won't the land tremble for this, and everyone mourn who dwells in it?  Yes, it will rise up wholly like the River; and it will be stirred up and sink again, like the River of Egypt. ^8

It will happen in that day," says the Lord Yahweh, "that I will cause the sun to go down at noon, and I will darken the earth in the clear day. ^9

I will turn your feasts into mourning, and all your songs into lamentation; and I will make you wear sackcloth on all your bodies, and baldness on every head. I will make it like the mourning for an only son, and the end of it like a bitter day. ^10

Behold, the days come," says the Lord Yahweh, "that I will send a famine in the land, not a famine of bread, nor a thirst for water, but of hearing the words of Yahweh. ^11

They will wander from sea to sea, and from the north even to the east; they will run back and forth to seek the word of Yahweh, and will not find it. ^12

In that day the beautiful virgins and the young men will faint for thirst. ^13

Those who swear by the sin of Samaria, and say, 'As your god, Dan, lives;' and, 'As the way of Beersheba lives;' they will fall, and never rise up again." ^14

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