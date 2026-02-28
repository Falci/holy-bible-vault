---
type: chapter
book: Job 
book_id: 18 
chapter: 11
verses: 20
---
# Job 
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
Then [[people/Zophar|Zophar]], the Naamathite, answered, ^1

"Shouldn't the multitude of words be answered?  Should a man full of talk be justified? ^2

Should your boastings make men hold their peace? When you mock, shall no man make you ashamed? ^3

For you say, 'My doctrine is pure.  I am clean in your eyes.' ^4

But oh that [[people/YHVH|God]] would speak, and open his lips against you, ^5

that he would show you the secrets of wisdom!  For true wisdom has two sides.  Know therefore that [[people/YHVH|God]] exacts of you less than your iniquity deserves. ^6

"Can you fathom the mystery of [[people/YHVH|God]]?  Or can you probe the limits of the [[people/YHVH|Almighty]]? ^7

They are high as heaven.  What can you do?  They are deeper than Sheol.  What can you know? ^8

Its measure is longer than the earth, and broader than the sea. ^9

If he passes by, or confines, or convenes a court, then who can oppose him? ^10

For he knows false men.  He sees iniquity also, even though he doesn't consider it. ^11

An empty-headed man becomes wise when a man is born as a wild donkey's colt. ^12

"If you set your heart aright, stretch out your hands toward him. ^13

If iniquity is in your hand, put it far away.  Don't let unrighteousness dwell in your tents. ^14

Surely then shall you lift up your face without spot; Yes, you shall be steadfast, and shall not fear: ^15

for you shall forget your misery.  You shall remember it as waters that are passed away. ^16

Life shall be clearer than the noonday.  Though there is darkness, it shall be as the morning. ^17

You shall be secure, because there is hope.  Yes, you shall search, and shall take your rest in safety. ^18

Also you shall lie down, and none shall make you afraid. Yes, many shall court your favor. ^19

But the eyes of the wicked shall fail.  They shall have no way to flee.  Their hope shall be the giving up of the spirit." ^20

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