---
type: chapter
book: Psalms 
book_id: 19 
chapter: 9
verses: 20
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
## Chapter 9
<<For the Chief Musician.  Set to "The Death of the Son." A Psalm by David.>> I will give thanks to Yahweh with my whole heart.  I will tell of all your marvelous works. ^1

I will be glad and rejoice in you.  I will sing praise to your name, O Most High. ^2

When my enemies turn back, they stumble and perish in your presence. ^3

For you have maintained my just cause.  You sit on the throne judging righteously. ^4

You have rebuked the nations.  You have destroyed the wicked. You have blotted out their name forever and ever. ^5

The enemy is overtaken by endless ruin.  The very memory of the cities which you have overthrown has perished. ^6

But Yahweh reigns forever.  He has prepared his throne for judgment. ^7

He will judge the world in righteousness.  He will administer judgment to the peoples in uprightness. ^8

Yahweh will also be a high tower for the oppressed; a high tower in times of trouble. ^9

Those who know your name will put their trust in you, for you, Yahweh, have not forsaken those who seek you. ^10

Sing praises to Yahweh, who dwells in Zion, and declare among the people what he has done. ^11

For he who avenges blood remembers them.  He doesn't forget the cry of the afflicted. ^12

Have mercy on me, Yahweh.  See my affliction by those who hate me, and lift me up from the gates of death; ^13

that I may show forth all your praise.  In the gates of the daughter of Zion, I will rejoice in your salvation. ^14

The nations have sunk down in the pit that they made. In the net which they hid, their own foot is taken. ^15

Yahweh has made himself known.  He has executed judgment.  The wicked is snared by the work of his own hands.  Meditation.  Selah. ^16

The wicked shall be turned back to Sheol, even all the nations that forget [[people/YHVH|God]]. ^17

For the needy shall not always be forgotten, nor the hope of the poor perish forever. ^18

Arise, Yahweh!  Don't let man prevail.  Let the nations be judged in your sight. ^19

Put them in fear, Yahweh.  Let the nations know that they are only men.  Selah. ^20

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