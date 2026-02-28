---
type: chapter
book: Revelation 
book_id: 66 
chapter: 12
verses: 17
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
## Chapter 12
A great sign was seen in heaven:  a woman clothed with the sun, and the moon under her feet, and on her head a crown of twelve stars. ^1

She was with child.  She cried out in pain, laboring to give birth. ^2

Another sign was seen in heaven.  Behold, a great red dragon, having seven heads and ten horns, and on his heads seven crowns. ^3

His tail drew one third of the stars of the sky, and threw them to the earth.  The dragon stood before the woman who was about to give birth, so that when she gave birth he might devour her child. ^4

She gave birth to a son, a male child, who is to rule all the nations with a rod of iron.  Her child was caught up to [[people/YHVH_2|God]], and to his throne. ^5

The woman fled into the wilderness, where she has a place prepared by [[people/YHVH_2|God]], that there they may nourish her one thousand two hundred sixty days. ^6

There was war in the sky.  [[people/Michael_9|Michael]] and his angels made war on the dragon.  The dragon and his angels made war. ^7

They didn't prevail, neither was a place found for him any more in heaven. ^8

The great dragon was thrown down, the old serpent, he who is called [[people/Satan|the devil]] and [[people/Satan|Satan]], the deceiver of the whole world. He was thrown down to the earth, and his angels were thrown down with him. ^9

I heard a loud voice in heaven, saying, "Now is come the salvation, the power, and the Kingdom of our [[people/YHVH_2|God]], and the authority of his [[people/YHVH|Christ]]; for the accuser of our brothers has been thrown down, who accuses them before our God day and night. ^10

They overcame him because of the [[people/YHVH|Lamb]]'s blood, and because of the word of their testimony.  They didn't love their life, even to death. ^11

Therefore rejoice, heavens, and you who dwell in them. Woe to the earth and to the sea, because the devil has gone down to you, having great wrath, knowing that he has but a short time." ^12

When the dragon saw that he was thrown down to the earth, he persecuted the woman who gave birth to the male child. ^13

Two wings of the great eagle were given to the woman, that she might fly into the wilderness to her place, so that she might be nourished for a time, and times, and half a time, from the face of the serpent. ^14

The serpent spewed water out of his mouth after the woman like a river, that he might cause her to be carried away by the stream. ^15

The earth helped the woman, and the earth opened its mouth and swallowed up the river which the dragon spewed out of his mouth. ^16

The dragon grew angry with the woman, and went away to make war with the rest of her seed, who keep [[people/YHVH|God]]'s commandments and hold [[people/YHVH|Jesus]]' testimony. ^17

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