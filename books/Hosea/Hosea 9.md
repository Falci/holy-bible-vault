---
type: chapter
book: Hosea 
book_id: 28 
chapter: 9
verses: 17
---
# Hosea 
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
## Chapter 9
Don't rejoice, Israel, to jubilation like the nations; for you were unfaithful to your [[people/YHVH|God]].  You love the wages of a prostitute at every grain threshing floor. ^1

The threshing floor and the winepress won't feed them, and the new wine will fail her. ^2

They won't dwell in Yahweh's land; but Ephraim will return to Egypt, and they will eat unclean food in Assyria. ^3

They won't pour out wine offerings to Yahweh, neither will they be pleasing to him.  Their sacrifices will be to them like the bread of mourners; all who eat of it will be polluted; for their bread will be for their appetite.  It will not come into the house of Yahweh. ^4

What will you do in the day of solemn assembly, and in the day of the feast of Yahweh? ^5

For, behold, they have gone away from destruction. Egypt will gather them up.  Memphis will bury them. Nettles will possess their pleasant things of silver. Thorns will be in their tents. ^6

The days of visitation have come.  The days of reckoning have come. Israel will consider the prophet to be a fool, and the man who is inspired to be insane, because of the abundance of your sins, and because your hostility is great. ^7

A prophet watches over Ephraim with my [[people/YHVH|God]].  A fowler's snare is on all of his paths, and hostility in the house of his God. ^8

They have deeply corrupted themselves, as in the days of Gibeah. He will remember their iniquity.  He will punish them for their sins. ^9

I found Israel like grapes in the wilderness.  I saw your fathers as the first ripe in the fig tree at its first season; but they came to Baal Peor, and consecrated themselves to the shameful thing, and became abominable like that which they loved. ^10

As for Ephraim, their glory will fly away like a bird. There will be no birth, none with child, and no conception. ^11

Though they bring up their children, yet I will bereave them, so that not a man shall be left.  Indeed, woe also to them when I depart from them! ^12

I have seen Ephraim, like Tyre, planted in a pleasant place; but Ephraim will bring out his children to the murderer. ^13

Give them--Yahweh what will you give?  Give them a miscarrying womb and dry breasts. ^14

"All their wickedness is in Gilgal; for there I hated them. Because of the wickedness of their deeds I will drive them out of my house!  I will love them no more. All their princes are rebels. ^15

Ephraim is struck.  Their root has dried up.  They will bear no fruit.  Even though they bring forth, yet I will kill the beloved ones of their womb." ^16

My [[people/YHVH|God]] will cast them away, because they did not listen to him; and they will be wanderers among the nations. ^17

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