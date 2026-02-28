---
type: chapter
book: Revelation 
book_id: 66 
chapter: 19
verses: 21
---
# Revelation 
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
## Chapter 19
After these things I heard something like a loud voice of a great multitude in heaven, saying, "Hallelujah!  Salvation, power, and glory belong to our [[people/YHVH|God]]: ^1

for true and righteous are his judgments.  For he has judged the great prostitute, who corrupted the earth with her sexual immorality, and he has avenged the blood of his servants at her hand." ^2

A second said, "Hallelujah!  Her smoke goes up forever and ever." ^3

The twenty-four elders and the four living creatures fell down and worshiped [[people/YHVH|God]] who sits on the throne, saying, "Amen!  Hallelujah!" ^4

A voice came forth from the throne, saying, "Give praise to our [[people/YHVH|God]], all you his servants, you who fear him, the small and the great!" ^5

I heard something like the voice of a great multitude, and like the voice of many waters, and like the voice of mighty thunders, saying, "Hallelujah!  For the Lord our God, the [[people/YHVH|Almighty]], reigns! ^6

Let us rejoice and be exceedingly glad, and let us give the glory to him.  For the marriage of the [[people/YHVH|Lamb]] has come, and his wife has made herself ready." ^7

It was given to her that she would array herself in bright, pure, fine linen:  for the fine linen is the righteous acts of the saints. ^8

He said to me, "Write, 'Blessed are those who are invited to the marriage supper of the [[people/YHVH|Lamb]].'"  He said to me, "These are true words of [[people/YHVH|God]]." ^9

I fell down before his feet to worship him.  He said to me, "Look!  Don't do it!  I am a fellow bondservant with you and with your brothers who hold the testimony of [[people/YHVH|Jesus]]. Worship [[people/YHVH|God]], for the testimony of Jesus is the Spirit of Prophecy." ^10

I saw the heaven opened, and behold, a white horse, and he who sat on it is called [[people/YHVH|Faithful and True]]. In righteousness he judges and makes war. ^11

His eyes are a flame of fire, and on his head are many crowns. He has names written and a name written which no one knows but he himself. ^12

He is clothed in a garment sprinkled with blood. His name is called "The [[people/YHVH|Word of God]]." ^13

The armies which are in heaven followed him on white horses, clothed in white, pure, fine linen. ^14

Out of his mouth proceeds a sharp, double-edged sword, that with it he should strike the nations.  He will rule them with an iron rod.{Psalm 2:9} He treads the winepress of the fierceness of the wrath of [[people/YHVH|God]], the [[people/YHVH|Almighty]]. ^15

He has on his garment and on his thigh a name written, "KING OF KINGS, AND LORD OF LORDS." ^16

I saw an angel standing in the sun.  He cried with a loud voice, saying to all the birds that fly in the sky, "Come!  Be gathered together to the great supper of [[people/YHVH|God]],{TR reads "supper of the great God" instead of "great supper of God"} ^17

that you may eat the flesh of kings, the flesh of captains, the flesh of mighty men, and the flesh of horses and of those who sit on them, and the flesh of all men, both free and slave, and small and great." ^18

I saw the beast, and the kings of the earth, and their armies, gathered together to make war against him who sat on the horse, and against his army. ^19

The beast was taken, and with him the false prophet who worked the signs in his sight, with which he deceived those who had received the mark of the beast and those who worshiped his image. These two were thrown alive into the lake of fire that burns with sulfur. ^20

The rest were killed with the sword of him who sat on the horse, the sword which came forth out of his mouth. All the birds were filled with their flesh. ^21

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