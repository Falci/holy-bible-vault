---
type: chapter
book: Psalms 
book_id: 19 
chapter: 69
verses: 36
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
## Chapter 69
<<For the Chief Musician.  To the tune of "Lilies." By David.>> Save me, [[people/YHVH|God]], for the waters have come up to my neck! ^1

I sink in deep mire, where there is no foothold. I have come into deep waters, where the floods overflow me. ^2

I am weary with my crying.  My throat is dry.  My eyes fail, looking for my [[people/YHVH|God]]. ^3

Those who hate me without a cause are more than the hairs of my head. Those who want to cut me off, being my enemies wrongfully, are mighty.  I have to restore what I didn't take away. ^4

[[people/YHVH|God]], you know my foolishness.  My sins aren't hidden from you. ^5

Don't let those who wait for you be shamed through me, Lord Yahweh of Armies.  Don't let those who seek you be brought to dishonor through me, [[people/YHVH|God of Israel]]. ^6

Because for your sake, I have borne reproach.  Shame has covered my face. ^7

I have become a stranger to my brothers, an alien to my mother's children. ^8

For the zeal of your house consumes me.  The reproaches of those who reproach you have fallen on me. ^9

When I wept and I fasted, that was to my reproach. ^10

When I made sackcloth my clothing, I became a byword to them. ^11

Those who sit in the gate talk about me.  I am the song of the drunkards. ^12

But as for me, my prayer is to you, Yahweh, in an acceptable time. [[people/YHVH|God]], in the abundance of your loving kindness, answer me in the truth of your salvation. ^13

Deliver me out of the mire, and don't let me sink. Let me be delivered from those who hate me, and out of the deep waters. ^14

Don't let the flood waters overwhelm me, neither let the deep swallow me up.  Don't let the pit shut its mouth on me. ^15

Answer me, Yahweh, for your loving kindness is good. According to the multitude of your tender mercies, turn to me. ^16

Don't hide your face from your servant, for I am in distress. Answer me speedily! ^17

Draw near to my soul, and redeem it.  Ransom me because of my enemies. ^18

You know my reproach, my shame, and my dishonor. My adversaries are all before you. ^19

Reproach has broken my heart, and I am full of heaviness. I looked for some to take pity, but there was none; for comforters, but I found none. ^20

They also gave me gall for my food.  In my thirst, they gave me vinegar to drink. ^21

Let their table before them become a snare.  May it become a retribution and a trap. ^22

Let their eyes be darkened, so that they can't see. Let their backs be continually bent. ^23

Pour out your indignation on them.  Let the fierceness of your anger overtake them. ^24

Let their habitation be desolate.  Let no one dwell in their tents. ^25

For they persecute him whom you have wounded.  They tell of the sorrow of those whom you have hurt. ^26

Charge them with crime upon crime.  Don't let them come into your righteousness. ^27

Let them be blotted out of the book of life, and not be written with the righteous. ^28

But I am in pain and distress.  Let your salvation, [[people/YHVH|God]], protect me. ^29

I will praise the name of [[people/YHVH|God]] with a song, and will magnify him with thanksgiving. ^30

It will please Yahweh better than an ox, or a bull that has horns and hoofs. ^31

The humble have seen it, and are glad.  You who seek after [[people/YHVH|God]], let your heart live. ^32

For Yahweh hears the needy, and doesn't despise his captive people. ^33

Let heaven and earth praise him; the seas, and everything that moves therein! ^34

For [[people/YHVH|God]] will save Zion, and build the cities of Judah. They shall settle there, and own it. ^35

The children also of his servants shall inherit it. Those who love his name shall dwell therein. ^36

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