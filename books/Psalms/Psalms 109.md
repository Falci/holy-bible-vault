---
type: chapter
book: Psalms 
book_id: 19 
chapter: 109
verses: 31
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
## Chapter 109
<<For the Chief Musician.  A Psalm by David.>> [[people/YHVH|God]] of my praise, don't remain silent, ^1

for they have opened the mouth of the wicked and the mouth of deceit against me.  They have spoken to me with a lying tongue. ^2

They have also surrounded me with words of hatred, and fought against me without a cause. ^3

In return for my love, they are my adversaries; but I am in prayer. ^4

They have rewarded me evil for good, and hatred for my love. ^5

Set a wicked man over him.  Let an adversary stand at his right hand. ^6

When he is judged, let him come forth guilty.  Let his prayer be turned into sin. ^7

Let his days be few.  Let another take his office. ^8

Let his children be fatherless, and his wife a widow. ^9

Let his children be wandering beggars.  Let them be sought from their ruins. ^10

Let the creditor seize all that he has.  Let strangers plunder the fruit of his labor. ^11

Let there be none to extend kindness to him, neither let there be any to have pity on his fatherless children. ^12

Let his posterity be cut off.  In the generation following let their name be blotted out. ^13

Let the iniquity of his fathers be remembered by Yahweh. Don't let the sin of his mother be blotted out. ^14

Let them be before Yahweh continually, that he may cut off the memory of them from the earth; ^15

because he didn't remember to show kindness, but persecuted the poor and needy man, the broken in heart, to kill them. ^16

Yes, he loved cursing, and it came to him.  He didn't delight in blessing, and it was far from him. ^17

He clothed himself also with cursing as with his garment. It came into his inward parts like water, like oil into his bones. ^18

Let it be to him as the clothing with which he covers himself, for the belt that is always around him. ^19

This is the reward of my adversaries from Yahweh, of those who speak evil against my soul. ^20

But deal with me, Yahweh the [[people/YHVH|Lord]], for your name's sake, because your loving kindness is good, deliver me; ^21

for I am poor and needy.  My heart is wounded within me. ^22

I fade away like an evening shadow.  I am shaken off like a locust. ^23

My knees are weak through fasting.  My body is thin and lacks fat. ^24

I have also become a reproach to them.  When they see me, they shake their head. ^25

Help me, Yahweh, my God.  Save me according to your loving kindness; ^26

that they may know that this is your hand; that you, Yahweh, have done it. ^27

They may curse, but you bless.  When they arise, they will be shamed, but your servant shall rejoice. ^28

Let my adversaries be clothed with dishonor.  Let them cover themselves with their own shame as with a robe. ^29

I will give great thanks to Yahweh with my mouth.  Yes, I will praise him among the multitude. ^30

For he will stand at the right hand of the needy, to save him from those who judge his soul. ^31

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