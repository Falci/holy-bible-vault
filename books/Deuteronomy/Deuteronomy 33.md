---
type: chapter
book: Deuteronomy 
book_id: 5 
chapter: 33
verses: 29
---
# Deuteronomy 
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
## Chapter 33
This is the blessing, with which [[people/Moses|Moses]] the [[people/Moses|man of God]] blessed the children of [[people/Jacob|Israel]] before his death. ^1

He said, Yahweh came from Sinai, And rose from Seir to them. He shone forth from Mount Paran.  He came from the ten thousands of holy ones.  At his right hand was a fiery law for them. ^2

Yes, he loves the people.  All his saints are in your hand. They sat down at your feet; [Everyone] shall receive of your words. ^3

[[people/Moses|Moses]] commanded us a law, An inheritance for the assembly of [[people/Jacob|Jacob]]. ^4

He was king in Jeshurun, When the heads of the people were gathered, All the tribes of [[people/Jacob|Israel]] together. ^5

Let [[people/Reuben|Reuben]] live, and not die; Nor let his men be few. ^6

This is [the blessing] of [[people/Judah|Judah]]:  and he said, Hear, Yahweh, the voice of Judah.  Bring him in to his people. With his hands he contended for himself.  You shall be a help against his adversaries. ^7

Of [[people/Levi|Levi]] he said, Your Thummim and your Urim are with your godly one, whom you proved at Massah, with whom you strove at the waters of Meribah; ^8

who said of his father, and of his mother, I have not seen him; Neither did he acknowledge his brothers, Nor did he know his own children:  For they have observed your word, and keep your covenant. ^9

They shall teach Jacob your ordinances, and Israel your law. They shall put incense before you, and whole burnt offering on your altar. ^10

Yahweh, bless his substance.  Accept the work of his hands. Strike through the hips of those who rise up against him, of those who hate him, that they not rise again. ^11

Of Benjamin he said, The beloved of Yahweh shall dwell in safety by him.  He covers him all the day long. He dwells between his shoulders. ^12

Of Joseph he said, His land is blessed by Yahweh, for the precious things of the heavens, for the dew, for the deep that couches beneath, ^13

for the precious things of the fruits of the sun, for the precious things of the growth of the moons, ^14

for the chief things of the ancient mountains, for the precious things of the everlasting hills, ^15

for the precious things of the earth and its fullness, the good will of him who lived in the bush{i. e. the burning bush of Exodus 3:3-4.}. Let [the blessing] come on the head of [[people/Joseph|Joseph]], On the crown of the head of him who was separate from his brothers. ^16

The firstborn of his herd, majesty is his.  His horns are the horns of the wild ox.  With them he shall push the peoples all of them, [even] the ends of the earth:  They are the ten thousands of [[people/Ephraim|Ephraim]].  They are the thousands of [[people/Manasseh|Manasseh]]. ^17

Of Zebulun he said, Rejoice, Zebulun, in your going out; and Issachar, in your tents. ^18

They shall call the peoples to the mountain.  There they will offer sacrifices of righteousness, for they shall draw out the abundance of the seas, the hidden treasures of the sand. ^19

Of Gad he said, He who enlarges Gad is blessed. He dwells as a lioness, and tears the arm, yes, the crown of the head. ^20

He provided the first part for himself, for there was the lawgiver's portion reserved.  He came [with] the heads of the people. He executed the righteousness of Yahweh, His ordinances with Israel. ^21

Of Dan he said, Dan is a lion's cub that leaps out of Bashan. ^22

Of Naphtali he said, Naphtali, satisfied with favor, full of the blessing of Yahweh, Possess the west and the south. ^23

Of Asher he said, Asher is blessed with children. Let him be acceptable to his brothers.  Let him dip his foot in oil. ^24

Your bars shall be iron and brass.  As your days, so shall your strength be. ^25

There is none like [[people/YHVH|God]], Jeshurun, who rides on the heavens for your help, In his excellency on the skies. ^26

The eternal [[people/YHVH|God]] is [your] dwelling place.  Underneath are the everlasting arms.  He thrust out the enemy from before you, and said, Destroy. ^27

Israel dwells in safety; the fountain of Jacob alone, In a land of grain and new wine.  Yes, his heavens drop down dew. ^28

You are happy, Israel.  Who is like you, a people saved by Yahweh, the shield of your help, the sword of your excellency! Your enemies shall submit themselves to you.  You shall tread on their high places. ^29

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