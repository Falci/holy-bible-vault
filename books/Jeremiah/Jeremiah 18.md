---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 18
verses: 23
---
# Jeremiah 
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
## Chapter 18
The word which came to [[people/Jeremiah_6|Jeremiah]] from Yahweh, saying, ^1

Arise, and go down to the potter's house, and there I will cause you to hear my words. ^2

Then I went down to the potter's house, and behold, he was making a work on the wheels. ^3

When the vessel that he made of the clay was marred in the hand of the potter, he made it again another vessel, as seemed good to the potter to make it. ^4

Then the word of Yahweh came to me, saying, ^5

House of [[people/Jacob|Israel]], can't I do with you as this potter? says Yahweh. Behold, as the clay in the potter's hand, so are you in my hand, house of Israel. ^6

At what instant I shall speak concerning a nation, and concerning a kingdom, to pluck up and to break down and to destroy it; ^7

if that nation, concerning which I have spoken, turn from their evil, I will repent of the evil that I thought to do to them. ^8

At what instant I shall speak concerning a nation, and concerning a kingdom, to build and to plant it; ^9

if they do that which is evil in my sight, that they not obey my voice, then I will repent of the good, with which I said I would benefit them. ^10

Now therefore, speak to the men of Judah, and to the inhabitants of Jerusalem, saying, Thus says Yahweh:  Behold, I frame evil against you, and devise a device against you: return you now everyone from his evil way, and amend your ways and your doings. ^11

But they say, It is in vain; for we will walk after our own devices, and we will do everyone after the stubbornness of his evil heart. ^12

Therefore thus says Yahweh:  Ask you now among the nations, who has heard such things; the virgin of Israel has done a very horrible thing. ^13

Shall the snow of Lebanon fail from the rock of the field? [or] shall the cold waters that flow down from afar be dried up? ^14

For my people have forgotten me, they have burned incense to false [gods]; and they have been made to stumble in their ways, in the ancient paths, to walk in byways, in a way not built up; ^15

to make their land an astonishment, and a perpetual hissing; everyone who passes thereby shall be astonished, and shake his head. ^16

I will scatter them as with an east wind before the enemy; I will show them the back, and not the face, in the day of their calamity. ^17

Then said they, Come, and let us devise devices against [[people/Jeremiah_6|Jeremiah]]; for the law shall not perish from the priest, nor counsel from the wise, nor the word from the prophet.  Come, and let us strike him with the tongue, and let us not give heed to any of his words. ^18

Give heed to me, Yahweh, and listen to the voice of those who contend with me. ^19

Shall evil be recompensed for good? for they have dug a pit for my soul.  Remember how I stood before you to speak good for them, to turn away your wrath from them. ^20

Therefore deliver up their children to the famine, and give them over to the power of the sword; and let their wives become childless, and widows; and let their men be slain of death, [and] their young men struck of the sword in battle. ^21

Let a cry be heard from their houses, when you shall bring a troop suddenly on them; for they have dug a pit to take me, and hid snares for my feet. ^22

Yet, Yahweh, you know all their counsel against me to kill me; don't forgive their iniquity, neither blot out their sin from your sight; but let them be overthrown before you; deal you with them in the time of your anger. ^23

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