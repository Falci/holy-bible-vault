---
type: chapter
book: Psalms 
book_id: 19 
chapter: 71
verses: 24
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
## Chapter 71
In you, Yahweh, I take refuge.  Never let me be disappointed. ^1

Deliver me in your righteousness, and rescue me. Turn your ear to me, and save me. ^2

Be to me a rock of refuge to which I may always go. Give the command to save me, for you are my rock and my fortress. ^3

Rescue me, my [[people/YHVH|God]], from the hand of the wicked, from the hand of the unrighteous and cruel man. ^4

For you are my hope, Lord Yahweh; my confidence from my youth. ^5

I have relied on you from the womb.  You are he who took me out of my mother's womb.  I will always praise you. ^6

I am a marvel to many, but you are my strong refuge. ^7

My mouth shall be filled with your praise, with your honor all the day. ^8

Don't reject me in my old age.  Don't forsake me when my strength fails. ^9

For my enemies talk about me.  Those who watch for my soul conspire together, ^10

saying, "[[people/YHVH|God]] has forsaken him.  Pursue and take him, for no one will rescue him." ^11

[[people/YHVH|God]], don't be far from me.  My God, hurry to help me. ^12

Let my accusers be disappointed and consumed.  Let them be covered with disgrace and scorn who want to harm me. ^13

But I will always hope, and will add to all of your praise. ^14

My mouth will tell about your righteousness, and of your salvation all day, though I don't know its full measure. ^15

I will come with the mighty acts of the Lord Yahweh. I will make mention of your righteousness, even of yours alone. ^16

[[people/YHVH|God]], you have taught me from my youth.  Until now, I have declared your wondrous works. ^17

Yes, even when I am old and gray-haired, [[people/YHVH|God]], don't forsake me, until I have declared your strength to the next generation, your might to everyone who is to come. ^18

Your righteousness also, [[people/YHVH|God]], reaches to the heavens; you have done great things.  God, who is like you? ^19

You, who have shown us many and bitter troubles, you will let me live.  You will bring us up again from the depths of the earth. ^20

Increase my honor, and comfort me again. ^21

I will also praise you with the harp for your faithfulness, my [[people/YHVH|God]]. I sing praises to you with the lyre, [[people/YHVH|Holy One of Israel]]. ^22

My lips shall shout for joy!  My soul, which you have redeemed, sings praises to you! ^23

My tongue will also talk about your righteousness all day long, for they are disappointed, and they are confounded, who want to harm me. ^24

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