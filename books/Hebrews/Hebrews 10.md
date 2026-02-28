---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 10
verses: 39
---
# Hebrews 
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
## Chapter 10
For the law, having a shadow of the good to come, not the very image of the things, can never with the same sacrifices year by year, which they offer continually, make perfect those who draw near. ^1

Or else wouldn't they have ceased to be offered, because the worshippers, having been once cleansed, would have had no more consciousness of sins? ^2

But in those sacrifices there is yearly reminder of sins. ^3

For it is impossible that the blood of bulls and goats should take away sins. ^4

Therefore when he comes into the world, he says, "Sacrifice and offering you didn't desire, but you prepared a body for me; ^5

You had no pleasure in whole burnt offerings and sacrifices for sin. ^6

Then I said, 'Behold, I have come (in the scroll of the book it is written of me) to do your will, O [[people/YHVH|God]].'"{Psalm 40:6-8} ^7

Previously saying, "Sacrifices and offerings and whole burnt offerings and sacrifices for sin you didn't desire, neither had pleasure in them" (those which are offered according to the law), ^8

then he has said, "Behold, I have come to do your will." He takes away the first, that he may establish the second, ^9

by which will we have been sanctified through the offering of the body of [[people/YHVH|Jesus Christ]] once for all. ^10

Every priest indeed stands day by day serving and often offering the same sacrifices, which can never take away sins, ^11

but he, when he had offered one sacrifice for sins forever, sat down on the right hand of [[people/YHVH_2|God]]; ^12

from that time waiting until his enemies are made the footstool of his feet. ^13

For by one offering he has perfected forever those who are being sanctified. ^14

The Holy Spirit also testifies to us, for after saying, ^15

"This is the covenant that I will make with them: 'After those days,' says the Lord, 'I will put my laws on their heart, I will also write them on their mind;'"{Jeremiah 31:33} then he says, ^16

"I will remember their sins and their iniquities no more."{Jeremiah 31:34} ^17

Now where remission of these is, there is no more offering for sin. ^18

Having therefore, brothers, boldness to enter into the holy place by the blood of [[people/YHVH|Jesus]], ^19

by the way which he dedicated for us, a new and living way, through the veil, that is to say, his flesh; ^20

and having a great priest over the house of [[people/YHVH|God]], ^21

let's draw near with a true heart in fullness of faith, having our hearts sprinkled from an evil conscience, and having our body washed with pure water, ^22

let us hold fast the confession of our hope without wavering; for he who promised is faithful. ^23

Let us consider how to provoke one another to love and good works, ^24

not forsaking our own assembling together, as the custom of some is, but exhorting one another; and so much the more, as you see the Day approaching. ^25

For if we sin willfully after we have received the knowledge of the truth, there remains no more a sacrifice for sins, ^26

but a certain fearful expectation of judgment, and a fierceness of fire which will devour the adversaries. ^27

A man who disregards [[people/Moses|Moses]]' law dies without compassion on the word of two or three witnesses. ^28

How much worse punishment, do you think, will he be judged worthy of, who has trodden under foot the [[people/YHVH|Son of God]], and has counted the blood of the covenant with which he was sanctified an unholy thing, and has insulted the Spirit of grace? ^29

For we know him who said, "Vengeance belongs to me," says the Lord, "I will repay."{Deuteronomy 32:35} Again, "The Lord will judge his people."{Deuteronomy 32:36; Psalm 135:14} ^30

It is a fearful thing to fall into the hands of the living God. ^31

But remember the former days, in which, after you were enlightened, you endured a great struggle with sufferings; ^32

partly, being exposed to both reproaches and oppressions; and partly, becoming partakers with those who were treated so. ^33

For you both had compassion on me in my chains, and joyfully accepted the plundering of your possessions, knowing that you have for yourselves a better possession and an enduring one in the heavens. ^34

Therefore don't throw away your boldness, which has a great reward. ^35

For you need endurance so that, having done the will of [[people/YHVH|God]], you may receive the promise. ^36

"In a very little while, he who comes will come, and will not wait. ^37

But the righteous will live by faith.  If he shrinks back, my soul has no pleasure in him."{Habakkuk 2:3-4} ^38

But we are not of those who shrink back to destruction, but of those who have faith to the saving of the soul. ^39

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