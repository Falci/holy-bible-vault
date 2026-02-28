---
type: chapter
book: Ecclesiastes 
book_id: 21 
chapter: 7
verses: 29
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
## Chapter 7
A good name is better than fine perfume; and the day of death better than the day of one's birth. ^1

It is better to go to the house of mourning than to go to the house of feasting:  for that is the end of all men, and the living should take this to heart. ^2

Sorrow is better than laughter; for by the sadness of the face the heart is made good. ^3

The heart of the wise is in the house of mourning; but the heart of fools is in the house of mirth. ^4

It is better to hear the rebuke of the wise, than for a man to hear the song of fools. ^5

For as the crackling of thorns under a pot, so is the laughter of the fool.  This also is vanity. ^6

Surely extortion makes the wise man foolish; and a bribe destroys the understanding. ^7

Better is the end of a thing than its beginning. The patient in spirit is better than the proud in spirit. ^8

Don't be hasty in your spirit to be angry, for anger rests in the bosom of fools. ^9

Don't say, "Why were the former days better than these?" For you do not ask wisely about this. ^10

Wisdom is as good as an inheritance.  Yes, it is more excellent for those who see the sun. ^11

For wisdom is a defense, even as money is a defense; but the excellency of knowledge is that wisdom preserves the life of him who has it. ^12

Consider the work of [[people/YHVH|God]], for who can make that straight, which he has made crooked? ^13

In the day of prosperity be joyful, and in the day of adversity consider; yes, [[people/YHVH|God]] has made the one side by side with the other, to the end that man should not find out anything after him. ^14

All this have I seen in my days of vanity:  there is a righteous man who perishes in his righteousness, and there is a wicked man who lives long in his evil-doing. ^15

Don't be overly righteous, neither make yourself overly wise. Why should you destroy yourself? ^16

Don't be too wicked, neither be foolish.  Why should you die before your time? ^17

It is good that you should take hold of this.  Yes, also from that don't withdraw your hand; for he who fears [[people/YHVH|God]] will come forth from them all. ^18

Wisdom is a strength to the wise man more than ten rulers who are in a city. ^19

Surely there is not a righteous man on earth, who does good and doesn't sin. ^20

Also don't take heed to all words that are spoken, lest you hear your servant curse you; ^21

for often your own heart knows that you yourself have likewise cursed others. ^22

All this have I proved in wisdom.  I said, "I will be wise;" but it was far from me. ^23

That which is, is far off and exceedingly deep. Who can find it out? ^24

I turned around, and my heart sought to know and to search out, and to seek wisdom and the scheme of things, and to know that wickedness is stupidity, and that foolishness is madness. ^25

I find more bitter than death the woman whose heart is snares and traps, whose hands are chains.  Whoever pleases [[people/YHVH|God]] shall escape from her; but the sinner will be ensnared by her. ^26

Behold, this have I found, says the [[people/Solomon|Preacher]], one to another, to find out the scheme; ^27

which my soul still seeks; but I have not found: one man among a thousand have I found; but a woman among all those have I not found. ^28

Behold, this only have I found:  that [[people/YHVH|God]] made man upright; but they search for many schemes. ^29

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