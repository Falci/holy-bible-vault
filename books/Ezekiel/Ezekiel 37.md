---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 37
verses: 28
---
# Ezekiel 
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
## Chapter 37
The hand of Yahweh was on me, and he brought me out in the Spirit of Yahweh, and set me down in the midst of the valley; and it was full of bones. ^1

He caused me to pass by them round about:  and behold, there were very many in the open valley; and behold, they were very dry. ^2

He said to me, [[people/Ezekiel|Son of man]], can these bones live?  I answered, Lord Yahweh, you know. ^3

Again he said to me, Prophesy over these bones, and tell them, you dry bones, hear the word of Yahweh. ^4

Thus says the Lord Yahweh to these bones:  Behold, I will cause breath to enter into you, and you shall live. ^5

I will lay sinews on you, and will bring up flesh on you, and cover you with skin, and put breath in you, and you shall live; and you shall know that I am Yahweh. ^6

So I prophesied as I was commanded:  and as I prophesied, there was a noise, and behold, an earthquake; and the bones came together, bone to its bone. ^7

I saw, and, behold, there were sinews on them, and flesh came up, and skin covered them above; but there was no breath in them. ^8

Then said he to me, Prophesy to the wind, prophesy, son of man, and tell the wind, Thus says the Lord Yahweh:  Come from the four winds, breath, and breathe on these slain, that they may live. ^9

So I prophesied as he commanded me, and the breath came into them, and they lived, and stood up on their feet, an exceedingly great army. ^10

Then he said to me, [[people/Ezekiel|Son of man]], these bones are the whole house of [[people/Jacob|Israel]]:  behold, they say, Our bones are dried up, and our hope is lost; we are clean cut off. ^11

Therefore prophesy, and tell them, Thus says the Lord Yahweh:  Behold, I will open your graves, and cause you to come up out of your graves, my people; and I will bring you into the land of Israel. ^12

You shall know that I am Yahweh, when I have opened your graves, and caused you to come up out of your graves, my people. ^13

I will put my Spirit in you, and you shall live, and I will place you in your own land:  and you shall know that I, Yahweh, have spoken it and performed it, says Yahweh. ^14

The word of Yahweh came again to me, saying, ^15

You, son of man, take one stick, and write on it, For [[people/Judah|Judah]], and for the children of [[people/Jacob|Israel]] his companions:  then take another stick, and write on it, For [[people/Joseph|Joseph]], the stick of [[people/Ephraim|Ephraim]], and [for] all the house of Israel his companions: ^16

and join them for you one to another into one stick, that they may become one in your hand. ^17

When the children of your people shall speak to you, saying, Will you not show us what you mean by these? ^18

tell them, Thus says the Lord Yahweh:  Behold, I will take the stick of [[people/Joseph|Joseph]], which is in the hand of [[people/Ephraim|Ephraim]], and the tribes of [[people/Jacob|Israel]] his companions; and I will put them with it, [even] with the stick of [[people/Judah|Judah]], and make them one stick, and they shall be one in my hand. ^19

The sticks whereon you write shall be in your hand before their eyes. ^20

Say to them, Thus says the Lord Yahweh:  Behold, I will take the children of [[people/Jacob|Israel]] from among the nations, where they are gone, and will gather them on every side, and bring them into their own land: ^21

and I will make them one nation in the land, on the mountains of Israel; and one king shall be king to them all; and they shall be no more two nations, neither shall they be divided into two kingdoms any more at all; ^22

neither shall they defile themselves any more with their idols, nor with their detestable things, nor with any of their transgressions; but I will save them out of all their dwelling places, in which they have sinned, and will cleanse them: so shall they be my people, and I will be their [[people/YHVH|God]]. ^23

[[people/David|My servant David]] shall be king over them; and they all shall have one shepherd:  they shall also walk in my ordinances, and observe my statutes, and do them. ^24

They shall dwell in the land that I have given to Jacob my servant, in which your fathers lived; and they shall dwell therein, they, and their children, and their children's children, forever: and David my servant shall be their prince for ever. ^25

Moreover I will make a covenant of peace with them; it shall be an everlasting covenant with them; and I will place them, and multiply them, and will set my sanctuary in the midst of them forevermore. ^26

My tent also shall be with them; and I will be their [[people/YHVH|God]], and they shall be my people. ^27

The nations shall know that I am Yahweh who sanctifies Israel, when my sanctuary shall be in the midst of them forevermore. ^28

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