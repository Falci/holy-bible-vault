---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 7
verses: 29
---
# 2 Samuel 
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
## Chapter 7
It happened, when the king lived in his house, and Yahweh had given him rest from all his enemies round about, ^1

that the king said to [[people/Nathan_2|Nathan]] the prophet, See now, I dwell in a house of cedar, but the ark of [[people/YHVH|God]] dwells within curtains. ^2

[[people/Nathan_2|Nathan]] said to the king, Go, do all that is in your heart; for Yahweh is with you. ^3

It happened the same night, that the word of Yahweh came to [[people/Nathan_2|Nathan]], saying, ^4

Go and tell my servant David, Thus says Yahweh, Shall you build me a house for me to dwell in? ^5

for I have not lived in a house since the day that I brought up the children of Israel out of Egypt, even to this day, but have moved around in a tent and in a tabernacle. ^6

In all places in which I have walked with all the children of Israel, spoke I a word with any of the tribes of Israel, whom I commanded to be shepherd of my people Israel, saying, Why have you not built me a house of cedar? ^7

Now therefore thus shall you tell my servant David, Thus says Yahweh of Armies, I took you from the sheep pen, from following the sheep, that you should be prince over my people, over Israel; ^8

and I have been with you wherever you went, and have cut off all your enemies from before you; and I will make you a great name, like the name of the great ones who are in the earth. ^9

I will appoint a place for my people Israel, and will plant them, that they may dwell in their own place, and be moved no more; neither shall the children of wickedness afflict them any more, as at the first, ^10

and [as] from the day that I commanded judges to be over my people Israel; and I will cause you to rest from all your enemies. Moreover Yahweh tells you that Yahweh will make you a house. ^11

When your days are fulfilled, and you shall sleep with your fathers, I will set up your seed after you, who shall proceed out of your bowels, and I will establish his kingdom. ^12

He shall build a house for my name, and I will establish the throne of his kingdom forever. ^13

I will be his father, and he shall be my son: if he commit iniquity, I will chasten him with the rod of men, and with the stripes of the children of men; ^14

but my loving kindness shall not depart from him, as I took it from [[people/Saul|Saul]], whom I put away before you. ^15

Your house and your kingdom shall be made sure for ever before you: your throne shall be established forever. ^16

According to all these words, and according to all this vision, so did [[people/Nathan_2|Nathan]] speak to [[people/David|David]]. ^17

Then [[people/David|David]] the king went in, and sat before Yahweh; and he said, Who am I, Lord Yahweh, and what is my house, that you have brought me thus far? ^18

This was yet a small thing in your eyes, Lord Yahweh; but you have spoken also of your servant's house for a great while to come; and this [too] after the manner of men, Lord Yahweh! ^19

What can [[people/David|David]] say more to you? for you know your servant, Lord Yahweh. ^20

For your word's sake, and according to your own heart, have you worked all this greatness, to make your servant know it. ^21

Therefore you are great, Yahweh [[people/YHVH|God]]:  for there is none like you, neither is there any God besides you, according to all that we have heard with our ears. ^22

What one nation in the earth is like your people, even like Israel, whom [[people/YHVH|God]] went to redeem to himself for a people, and to make him a name, and to do great things for you, and awesome things for your land, before your people, whom you redeem to you out of Egypt, [from] the nations and their gods? ^23

You did establish to yourself your people Israel to be a people to you forever; and you, Yahweh, became their [[people/YHVH|God]]. ^24

Now, Yahweh God, the word that you have spoken concerning your servant, and concerning his house, confirm you it forever, and do as you have spoken. ^25

Let your name be magnified forever, saying, Yahweh of Armies is [[people/YHVH|God]] over Israel; and the house of your servant [[people/David|David]] shall be established before you. ^26

For you, Yahweh of Armies, the [[people/YHVH|God of Israel]], have revealed to your servant, saying, I will build you a house: therefore has your servant found in his heart to pray this prayer to you. ^27

Now, O Lord Yahweh, you are [[people/YHVH|God]], and your words are truth, and you have promised this good thing to your servant: ^28

now therefore let it please you to bless the house of your servant, that it may continue forever before you; for you, Lord Yahweh, have spoken it:  and with your blessing let the house of your servant be blessed forever. ^29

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