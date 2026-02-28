---
type: chapter
book: James 
book_id: 59 
chapter: 4
verses: 17
---
# James 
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
## Chapter 4
Where do wars and fightings among you come from? Don't they come from your pleasures that war in your members? ^1

You lust, and don't have.  You kill, covet, and can't obtain. You fight and make war.  You don't have, because you don't ask. ^2

You ask, and don't receive, because you ask with wrong motives, so that you may spend it for your pleasures. ^3

You adulterers and adulteresses, don't you know that friendship with the world is enmity with [[people/YHVH|God]]?  Whoever therefore wants to be a friend of the world makes himself an enemy of God. ^4

Or do you think that the Scripture says in vain, "The Spirit who lives in us yearns jealously"? ^5

But he gives more grace.  Therefore it says, "[[people/YHVH|God]] resists the proud, but gives grace to the humble."{Proverbs 3:34} ^6

Be subject therefore to [[people/YHVH|God]].  But resist the devil, and he will flee from you. ^7

Draw near to [[people/YHVH|God]], and he will draw near to you.  Cleanse your hands, you sinners; and purify your hearts, you double-minded. ^8

Lament, mourn, and weep.  Let your laughter be turned to mourning, and your joy to gloom. ^9

Humble yourselves in the sight of the Lord, and he will exalt you. ^10

Don't speak against one another, brothers.  He who speaks against a brother and judges his brother, speaks against the law and judges the law.  But if you judge the law, you are not a doer of the law, but a judge. ^11

Only one is the lawgiver, who is able to save and to destroy. But who are you to judge another? ^12

Come now, you who say, "Today or tomorrow let's go into this city, and spend a year there, trade, and make a profit." ^13

Whereas you don't know what your life will be like tomorrow. For what is your life?  For you are a vapor, that appears for a little time, and then vanishes away. ^14

For you ought to say, "If the [[people/YHVH|Lord]] wills, we will both live, and do this or that." ^15

But now you glory in your boasting.  All such boasting is evil. ^16

To him therefore who knows to do good, and doesn't do it, to him it is sin. ^17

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