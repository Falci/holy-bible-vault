---
type: chapter
book: Nehemiah 
book_id: 16 
chapter: 6
verses: 19
---
# Nehemiah 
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
## Chapter 6
Now it happened, when it was reported to [[people/Sanballat|Sanballat]] and [[people/Tobiah_2|Tobiah]], and to [[people/Geshem|Geshem]] the Arabian, and to the rest of our enemies, that I had built the wall, and that there was no breach left therein; (though even to that time I had not set up the doors in the gates;) ^1

that [[people/Sanballat|Sanballat]] and [[people/Geshem|Geshem]] sent to me, saying, Come, let us meet together in [one of] the villages in the plain of Ono. But they thought to do me mischief. ^2

I sent messengers to them, saying, I am doing a great work, so that I can't come down:  why should the work cease, while I leave it, and come down to you? ^3

They sent to me four times after this sort; and I answered them after the same manner. ^4

Then sent [[people/Sanballat|Sanballat]] his servant to me in like manner the fifth time with an open letter in his hand, ^5

in which was written, It is reported among the nations, and [[people/Geshem|Gashmu]] says it, that you and the Jews think to rebel; for which cause you are building the wall:  and you would be their king, according to these words. ^6

You have also appointed prophets to preach of you at Jerusalem, saying, There is a king in Judah:  and now shall it be reported to the king according to these words. Come now therefore, and let us take counsel together. ^7

Then I sent to him, saying, There are no such things done as you say, but you feign them out of your own heart. ^8

For they all would have made us afraid, saying, Their hands shall be weakened from the work, that it not be done. But now, [[[people/YHVH|God]]], strengthen you my hands. ^9

I went to the house of [[people/Shemaiah_18|Shemaiah]] the son of [[people/Delaiah_4|Delaiah]] the son of [[people/Mehetabel_2|Mehetabel]], who was shut up; and he said, Let us meet together in the house of [[people/YHVH|God]], within the temple, and let us shut the doors of the temple:  for they will come to kill you; yes, in the night will they come to kill you. ^10

I said, Should such a man as I flee? and who is there that, being such as I, would go into the temple to save his life? I will not go in. ^11

I discerned, and behold, [[people/YHVH|God]] had not sent him; but he pronounced this prophecy against me:  and [[people/Tobiah_2|Tobiah]] and [[people/Sanballat|Sanballat]] had hired him. ^12

For this cause was he hired, that I should be afraid, and do so, and sin, and that they might have matter for an evil report, that they might reproach me. ^13

Remember, my [[people/YHVH|God]], [[people/Tobiah_2|Tobiah]] and [[people/Sanballat|Sanballat]] according to these their works, and also the prophetess [[people/Noadiah_2|Noadiah]], and the rest of the prophets, that would have put me in fear. ^14

So the wall was finished in the twenty-fifth [day] of [the month] Elul, in fifty-two days. ^15

It happened, when all our enemies heard [of it], that all the nations that were about us feared, and were much cast down in their own eyes; for they perceived that this work was worked of our [[people/YHVH|God]]. ^16

Moreover in those days the nobles of Judah sent many letters to [[people/Tobiah_2|Tobiah]], and [the letters] of Tobiah came to them. ^17

For there were many in Judah sworn to him, because he was the son-in-law of [[people/Shecaniah_7|Shecaniah]] the son of [[people/Arah_3|Arah]]; and his son [[people/Jehohanan_3|Jehohanan]] had taken the daughter of [[people/Meshullam_11|Meshullam]] the son of [[people/Berechiah_5|Berechiah]] as wife. ^18

Also they spoke of his good deeds before me, and reported my words to him.  [[people/Tobiah_2|Tobiah]] sent letters to put me in fear. ^19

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