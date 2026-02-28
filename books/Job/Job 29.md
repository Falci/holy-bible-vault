---
type: chapter
book: Job 
book_id: 18 
chapter: 29
verses: 25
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
## Chapter 29
[[people/Job|Job]] again took up his parable, and said, ^1

"Oh that I were as in the months of old, as in the days when [[people/YHVH|God]] watched over me; ^2

when his lamp shone on my head, and by his light I walked through darkness, ^3

as I was in the ripeness of my days, when the friendship of [[people/YHVH|God]] was in my tent, ^4

when the [[people/YHVH|Almighty]] was yet with me, and my children were around me, ^5

when my steps were washed with butter, and the rock poured out streams of oil for me, ^6

when I went forth to the city gate, when I prepared my seat in the street. ^7

The young men saw me and hid themselves.  The aged rose up and stood. ^8

The princes refrained from talking, and laid their hand on their mouth. ^9

The voice of the nobles was hushed, and their tongue stuck to the roof of their mouth. ^10

For when the ear heard me, then it blessed me; and when the eye saw me, it commended me: ^11

Because I delivered the poor who cried, and the fatherless also, who had none to help him, ^12

the blessing of him who was ready to perish came on me, and I caused the widow's heart to sing for joy. ^13

I put on righteousness, and it clothed me.  My justice was as a robe and a diadem. ^14

I was eyes to the blind, and feet to the lame. ^15

I was a father to the needy.  The cause of him who I didn't know, I searched out. ^16

I broke the jaws of the unrighteous, and plucked the prey out of his teeth. ^17

Then I said, 'I shall die in my own house, I shall number my days as the sand. ^18

My root is spread out to the waters.  The dew lies all night on my branch. ^19

My glory is fresh in me.  My bow is renewed in my hand.' ^20

"Men listened to me, waited, and kept silence for my counsel. ^21

After my words they didn't speak again.  My speech fell on them. ^22

They waited for me as for the rain.  Their mouths drank as with the spring rain. ^23

I smiled on them when they had no confidence.  They didn't reject the light of my face. ^24

I chose out their way, and sat as chief.  I lived as a king in the army, as one who comforts the mourners. ^25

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