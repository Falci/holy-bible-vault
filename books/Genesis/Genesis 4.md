---
type: chapter
book: Genesis 
book_id: 1 
chapter: 4
verses: 26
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
## Chapter 4
The man knew [[people/Eve|Eve]] his wife.  She conceived, and gave birth to [[people/Cain|Cain]], and said, "I have gotten a man with Yahweh's help." ^1

Again she gave birth, to [[people/Cain|Cain]]'s brother [[people/Abel|Abel]].  Abel was a keeper of sheep, but Cain was a tiller of the ground. ^2

As time passed, it happened that [[people/Cain|Cain]] brought an offering to Yahweh from the fruit of the ground. ^3

[[people/Abel|Abel]] also brought some of the firstborn of his flock and of the fat of it.  Yahweh respected Abel and his offering, ^4

but he didn't respect [[people/Cain|Cain]] and his offering.  Cain was very angry, and the expression on his face fell. ^5

Yahweh said to [[people/Cain|Cain]], "Why are you angry?  Why has the expression of your face fallen? ^6

If you do well, will it not be lifted up?  If you don't do well, sin crouches at the door.  Its desire is for you, but you are to rule over it." ^7

[[people/Cain|Cain]] said to [[people/Abel|Abel]], his brother, "Let's go into the field." It happened when they were in the field, that Cain rose up against Abel, his brother, and killed him. ^8

Yahweh said to [[people/Cain|Cain]], "Where is [[people/Abel|Abel]], your brother?" He said, "I don't know.  Am I my brother's keeper?" ^9

Yahweh said, "What have you done?  The voice of your brother's blood cries to me from the ground. ^10

Now you are cursed because of the ground, which has opened its mouth to receive your brother's blood from your hand. ^11

From now on, when you till the ground, it won't yield its strength to you.  You shall be a fugitive and a wanderer in the earth." ^12

[[people/Cain|Cain]] said to Yahweh, "My punishment is greater than I can bear. ^13

Behold, you have driven me out this day from the surface of the ground.  I will be hidden from your face, and I will be a fugitive and a wanderer in the earth. It will happen that whoever finds me will kill me." ^14

Yahweh said to him, "Therefore whoever slays [[people/Cain|Cain]], vengeance will be taken on him sevenfold."  Yahweh appointed a sign for Cain, lest any finding him should strike him. ^15

[[people/Cain|Cain]] went out from Yahweh's presence, and lived in the land of Nod, east of Eden. ^16

[[people/Cain|Cain]] knew his wife.  She conceived, and gave birth to [[people/Enoch|Enoch]]. He built a city, and called the name of the city, after the name of his son, Enoch. ^17

To [[people/Enoch|Enoch]] was born [[people/Irad|Irad]].  Irad became the father of [[people/Mehujael|Mehujael]]. Mehujael became the father of [[people/Methushael|Methushael]].  Methushael became the father of [[people/Lamech|Lamech]]. ^18

[[people/Lamech|Lamech]] took two wives:  the name of the one was [[people/Adah|Adah]], and the name of the other [[people/Zillah|Zillah]]. ^19

[[people/Adah|Adah]] gave birth to [[people/Jabal|Jabal]], who was the father of those who dwell in tents and have livestock. ^20

His brother's name was [[people/Jubal|Jubal]], who was the father of all who handle the harp and pipe. ^21

[[people/Zillah|Zillah]] also gave birth to Tubal Cain, the forger of every cutting instrument of brass and iron.  Tubal Cain's sister was [[people/Naamah|Naamah]]. ^22

[[people/Lamech|Lamech]] said to his wives, "[[people/Adah|Adah]] and [[people/Zillah|Zillah]], hear my voice. You wives of Lamech, listen to my speech, for I have slain a man for wounding me, a young man for bruising me. ^23

If [[people/Cain|Cain]] will be avenged seven times, truly [[people/Lamech|Lamech]] seventy-seven times." ^24

[[people/Adam|Adam]] knew his wife again.  She gave birth to a son, and named him [[people/Seth|Seth]], "for [[people/YHVH|God]] has appointed me another child instead of [[people/Abel|Abel]], for [[people/Cain|Cain]] killed him." ^25

There was also born a son to [[people/Seth|Seth]], and he named him [[people/Enosh|Enosh]]. Then men began to call on Yahweh's name. ^26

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