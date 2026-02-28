---
type: chapter
book: Genesis 
book_id: 1 
chapter: 35
verses: 29
---
# Genesis 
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
## Chapter 35
[[people/YHVH|God]] said to [[people/Jacob|Jacob]], "Arise, go up to Bethel, and live there. Make there an altar to God, who appeared to you when you fled from the face of [[people/Esau|Esau]] your brother." ^1

Then [[people/Jacob|Jacob]] said to his household, and to all who were with him, "Put away the foreign gods that are among you, purify yourselves, change your garments. ^2

Let us arise, and go up to Bethel.  I will make there an altar to [[people/YHVH|God]], who answered me in the day of my distress, and was with me in the way which I went." ^3

They gave to [[people/Jacob|Jacob]] all the foreign gods which were in their hands, and the rings which were in their ears; and Jacob hid them under the oak which was by Shechem. ^4

They traveled, and a terror of God was on the cities that were around them, and they didn't pursue the sons of [[people/Jacob|Jacob]]. ^5

So [[people/Jacob|Jacob]] came to Luz (that is, Bethel), which is in the land of Canaan, he and all the people who were with him. ^6

He built an altar there, and called the place El Beth El; because there [[people/YHVH|God]] was revealed to him, when he fled from the face of his brother. ^7

[[people/Deborah|Deborah]], [[people/Rebekah|Rebekah]]'s nurse, died, and she was buried below Bethel under the oak; and the name of it was called Allon Bacuth. ^8

[[people/YHVH|God]] appeared to [[people/Jacob|Jacob]] again, when he came from Paddan Aram, and blessed him. ^9

[[people/YHVH|God]] said to him, "Your name is [[people/Jacob|Jacob]].  Your name shall not be Jacob any more, but your name will be [[people/Jacob|Israel]]." He named him Israel. ^10

[[people/YHVH|God]] said to him, "I am [[people/YHVH|God Almighty]].  Be fruitful and multiply. A nation and a company of nations will be from you, and kings will come out of your body. ^11

The land which I gave to [[people/Abram|Abraham]] and [[people/Isaac|Isaac]], I will give it to you, and to your seed after you will I give the land." ^12

[[people/YHVH|God]] went up from him in the place where he spoke with him. ^13

[[people/Jacob|Jacob]] set up a pillar in the place where he spoke with him, a pillar of stone.  He poured out a drink offering on it, and poured oil on it. ^14

[[people/Jacob|Jacob]] called the name of the place where [[people/YHVH|God]] spoke with him "Bethel." ^15

They traveled from Bethel.  There was still some distance to come to Ephrath, and [[people/Rachel|Rachel]] travailed.  She had hard labor. ^16

When she was in hard labor, the midwife said to her, "Don't be afraid, for now you will have another son." ^17

It happened, as her soul was departing (for she died), that she named him Benoni,{"Benoni" means "son of my trouble."} but his father named him [[people/Benjamin|Benjamin]].{"Benjamin" means "son of my right hand."} ^18

[[people/Rachel|Rachel]] died, and was buried in the way to Ephrath (the same is Bethlehem). ^19

[[people/Jacob|Jacob]] set up a pillar on her grave.  The same is the Pillar of [[people/Rachel|Rachel]]'s grave to this day. ^20

[[people/Jacob|Israel]] traveled, and spread his tent beyond the tower of Eder. ^21

It happened, while [[people/Jacob|Israel]] lived in that land, that [[people/Reuben|Reuben]] went and lay with [[people/Bilhah|Bilhah]], his father's concubine, and Israel heard of it. Now the sons of [[people/Jacob|Jacob]] were twelve. ^22

The sons of [[people/Leah|Leah]]:  [[people/Reuben|Reuben]] ([[people/Jacob|Jacob]]'s firstborn), [[people/Simeon|Simeon]], [[people/Levi|Levi]], [[people/Judah|Judah]], [[people/Issachar|Issachar]], and [[people/Zebulun|Zebulun]]. ^23

The sons of [[people/Rachel|Rachel]]:  [[people/Joseph|Joseph]] and [[people/Benjamin|Benjamin]]. ^24

The sons of [[people/Bilhah|Bilhah]] ([[people/Rachel|Rachel]]'s handmaid):  [[people/Dan|Dan]] and [[people/Naphtali|Naphtali]]. ^25

The sons of [[people/Zilpah|Zilpah]] ([[people/Leah|Leah]]'s handmaid):  [[people/Gad|Gad]] and [[people/Asher|Asher]]. These are the sons of [[people/Jacob|Jacob]], who were born to him in Paddan Aram. ^26

[[people/Jacob|Jacob]] came to [[people/Isaac|Isaac]] his father, to Mamre, to Kiriath Arba (which is Hebron), where [[people/Abram|Abraham]] and Isaac lived as foreigners. ^27

The days of [[people/Isaac|Isaac]] were one hundred eighty years. ^28

[[people/Isaac|Isaac]] gave up the spirit, and died, and was gathered to his people, old and full of days.  [[people/Esau|Esau]] and [[people/Jacob|Jacob]], his sons, buried him. ^29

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