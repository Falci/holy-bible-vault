---
type: chapter
book: Psalms 
book_id: 19 
chapter: 44
verses: 26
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
## Chapter 44
<<For the Chief Musician.  By the sons of Korah. A contemplative psalm.>> We have heard with our ears, [[people/YHVH|God]]; our fathers have told us, what work you did in their days, in the days of old. ^1

You drove out the nations with your hand, but you planted them. You afflicted the peoples, but you spread them abroad. ^2

For they didn't get the land in possession by their own sword, neither did their own arm save them; but your right hand, and your arm, and the light of your face, because you were favorable to them. ^3

You are my [[people/YHVH|King]], [[people/YHVH|God]].  Command victories for Jacob! ^4

Through you, will we push down our adversaries.  Through your name, will we tread them under who rise up against us. ^5

For I will not trust in my bow, neither shall my sword save me. ^6

But you have saved us from our adversaries, and have shamed those who hate us. ^7

In [[people/YHVH|God]] we have made our boast all day long, we will give thanks to your name forever.  Selah. ^8

But now you rejected us, and brought us to dishonor, and don't go out with our armies. ^9

You make us turn back from the adversary.  Those who hate us take spoil for themselves. ^10

You have made us like sheep for food, and have scattered us among the nations. ^11

You sell your people for nothing, and have gained nothing from their sale. ^12

You make us a reproach to our neighbors, a scoffing and a derision to those who are around us. ^13

You make us a byword among the nations, a shaking of the head among the peoples. ^14

All day long my dishonor is before me, and shame covers my face, ^15

At the taunt of one who reproaches and verbally abuses, because of the enemy and the avenger. ^16

All this has come on us, yet have we not forgotten you, Neither have we been false to your covenant. ^17

Our heart has not turned back, neither have our steps strayed from your path, ^18

Though you have crushed us in the haunt of jackals, and covered us with the shadow of death. ^19

If we have forgotten the name of our [[people/YHVH|God]], or spread forth our hands to a strange god; ^20

won't [[people/YHVH|God]] search this out?  For he knows the secrets of the heart. ^21

Yes, for your sake we are killed all day long.  We are regarded as sheep for the slaughter. ^22

Wake up!  Why do you sleep, [[people/YHVH|Lord]]?  Arise!  Don't reject us forever. ^23

Why do you hide your face, and forget our affliction and our oppression? ^24

For our soul is bowed down to the dust.  Our body cleaves to the earth. ^25

Rise up to help us.  Redeem us for your loving kindness' sake. ^26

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