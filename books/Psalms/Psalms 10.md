---
type: chapter
book: Psalms 
book_id: 19 
chapter: 10
verses: 18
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
## Chapter 10
Why do you stand far off, Yahweh?  Why do you hide yourself in times of trouble? ^1

In arrogance, the wicked hunt down the weak.  They are caught in the schemes that they devise. ^2

For the wicked boasts of his heart's cravings.  He blesses the greedy, and condemns Yahweh. ^3

The wicked, in the pride of his face, has no room in his thoughts for [[people/YHVH|God]]. ^4

His ways are prosperous at all times.  He is haughty, and your laws are far from his sight.  As for all his adversaries, he sneers at them. ^5

He says in his heart, "I shall not be shaken.  For generations I shall have no trouble." ^6

His mouth is full of cursing, deceit, and oppression. Under his tongue is mischief and iniquity. ^7

He lies in wait near the villages.  From ambushes, he murders the innocent.  His eyes are secretly set against the helpless. ^8

He lurks in secret as a lion in his ambush.  He lies in wait to catch the helpless.  He catches the helpless, when he draws him in his net. ^9

The helpless are crushed.  They collapse.  They fall under his strength. ^10

He says in his heart, "[[people/YHVH|God]] has forgotten.  He hides his face. He will never see it." ^11

Arise, Yahweh!  [[people/YHVH|God]], lift up your hand!  Don't forget the helpless. ^12

Why does the wicked person condemn [[people/YHVH|God]], and say in his heart, "God won't call me into account?" ^13

But you do see trouble and grief.  You consider it to take it into your hand.  You help the victim and the fatherless. ^14

Break the arm of the wicked.  As for the evil man, seek out his wickedness until you find none. ^15

Yahweh is [[people/YHVH|King]] forever and ever!  The nations will perish out of his land. ^16

Yahweh, you have heard the desire of the humble. You will prepare their heart.  You will cause your ear to hear, ^17

to judge the fatherless and the oppressed, that man who is of the earth may terrify no more. ^18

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