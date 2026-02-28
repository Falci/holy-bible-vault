---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 17
verses: 27
---
# 1 Chronicles 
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
## Chapter 17
It happened, when [[people/David|David]] lived in his house, that David said to [[people/Nathan_2|Nathan]] the prophet, Behold, I dwell in a house of cedar, but the ark of the covenant of Yahweh [dwells] under curtains. ^1

[[people/Nathan_2|Nathan]] said to [[people/David|David]], Do all that is in your heart; for [[people/YHVH|God]] is with you. ^2

It happened the same night, that the word of [[people/YHVH|God]] came to [[people/Nathan_2|Nathan]], saying, ^3

Go and tell David my servant, Thus says Yahweh, You shall not build me a house to dwell in: ^4

for I have not lived in a house since the day that I brought up Israel, to this day, but have gone from tent to tent, and from [one] tent [to another]. ^5

In all places in which I have walked with all Israel, spoke I a word with any of the judges of Israel, whom I commanded to be shepherd of my people, saying, Why have you not built me a house of cedar? ^6

Now therefore thus shall you tell my servant David, Thus says Yahweh of Armies, I took you from the sheep pen, from following the sheep, that you should be prince over my people Israel: ^7

and I have been with you wherever you have gone, and have cut off all your enemies from before you; and I will make you a name, like the name of the great ones who are in the earth. ^8

I will appoint a place for my people Israel, and will plant them, that they may dwell in their own place, and be moved no more; neither shall the children of wickedness waste them any more, as at the first, ^9

and [as] from the day that I commanded judges to be over my people Israel; and I will subdue all your enemies. Moreover I tell you that Yahweh will build you a house. ^10

It shall happen, when your days are fulfilled that you must go to be with your fathers, that I will set up your seed after you, who shall be of your sons; and I will establish his kingdom. ^11

He shall build me a house, and I will establish his throne forever. ^12

I will be his father, and he shall be my son:  and I will not take my loving kindness away from him, as I took it from him that was before you; ^13

but I will settle him in my house and in my kingdom forever; and his throne shall be established forever. ^14

According to all these words, and according to all this vision, so did [[people/Nathan_2|Nathan]] speak to [[people/David|David]]. ^15

Then [[people/David|David]] the king went in, and sat before Yahweh; and he said, Who am I, Yahweh God, and what is my house, that you have brought me thus far? ^16

This was a small thing in your eyes, [[people/YHVH|God]]; but you have spoken of your servant's house for a great while to come, and have regarded me according to the estate of a man of high degree, Yahweh God. ^17

What can [[people/David|David]] [say] yet more to you concerning the honor which is done to your servant? for you know your servant. ^18

Yahweh, for your servant's sake, and according to your own heart, have you worked all this greatness, to make known all [these] great things. ^19

Yahweh, there is none like you, neither is there any [[people/YHVH|God]] besides you, according to all that we have heard with our ears. ^20

What one nation in the earth is like your people Israel, whom [[people/YHVH|God]] went to redeem to himself for a people, to make you a name by great and awesome things, in driving out nations from before your people, whom you redeem out of Egypt? ^21

For your people Israel did you make your own people forever; and you, Yahweh, became their [[people/YHVH|God]]. ^22

Now, Yahweh, let the word that you have spoken concerning your servant, and concerning his house, be established forever, and do as you have spoken. ^23

Let your name be established and magnified forever, saying, Yahweh of Armies is the [[people/YHVH|God]] of [[people/Jacob|Israel]], even a God to Israel: and the house of [[people/David|David]] your servant is established before you. ^24

For you, my [[people/YHVH|God]], have revealed to your servant that you will build him a house:  therefore has your servant found [in his heart] to pray before you. ^25

Now, Yahweh, you are [[people/YHVH|God]], and have promised this good thing to your servant: ^26

and now it has pleased you to bless the house of your servant, that it may continue forever before you:  for you, Yahweh, have blessed, and it is blessed forever. ^27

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