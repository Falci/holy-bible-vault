---
type: chapter
book: Ecclesiastes 
book_id: 21 
chapter: 5
verses: 20
---
# Ecclesiastes 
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
## Chapter 5
Guard your steps when you go to [[people/YHVH|God]]'s house; for to draw near to listen is better than to give the sacrifice of fools, for they don't know that they do evil. ^1

Don't be rash with your mouth, and don't let your heart be hasty to utter anything before [[people/YHVH|God]]; for God is in heaven, and you on earth.  Therefore let your words be few. ^2

For as a dream comes with a multitude of cares, so a fool's speech with a multitude of words. ^3

When you vow a vow to [[people/YHVH|God]], don't defer to pay it; for he has no pleasure in fools.  Pay that which you vow. ^4

It is better that you should not vow, than that you should vow and not pay. ^5

Don't allow your mouth to lead you into sin. Don't protest before the messenger that this was a mistake. Why should [[people/YHVH|God]] be angry at your voice, and destroy the work of your hands? ^6

For in the multitude of dreams there are vanities, as well as in many words:  but you must fear [[people/YHVH|God]]. ^7

If you see the oppression of the poor, and the violent taking away of justice and righteousness in a district, don't marvel at the matter:  for one official is eyed by a higher one; and there are officials over them. ^8

Moreover the profit of the earth is for all.  The king profits from the field. ^9

He who loves silver shall not be satisfied with silver; nor he who loves abundance, with increase:  this also is vanity. ^10

When goods increase, those who eat them are increased; and what advantage is there to its owner, except to feast on them with his eyes? ^11

The sleep of a laboring man is sweet, whether he eats little or much; but the abundance of the rich will not allow him to sleep. ^12

There is a grievous evil which I have seen under the sun: wealth kept by its owner to his harm. ^13

Those riches perish by misfortune, and if he has fathered a son, there is nothing in his hand. ^14

As he came forth from his mother's womb, naked shall he go again as he came, and shall take nothing for his labor, which he may carry away in his hand. ^15

This also is a grievous evil, that in all points as he came, so shall he go.  And what profit does he have who labors for the wind? ^16

All his days he also eats in darkness, he is frustrated, and has sickness and wrath. ^17

Behold, that which I have seen to be good and proper is for one to eat and to drink, and to enjoy good in all his labor, in which he labors under the sun, all the days of his life which [[people/YHVH|God]] has given him; for this is his portion. ^18

Every man also to whom [[people/YHVH|God]] has given riches and wealth, and has given him power to eat of it, and to take his portion, and to rejoice in his labor--this is the gift of God. ^19

For he shall not often reflect on the days of his life; because [[people/YHVH|God]] occupies him with the joy of his heart. ^20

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