---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 6
verses: 35
---
# Proverbs 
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
My son, if you have become collateral for your neighbor, if you have struck your hands in pledge for a stranger; ^1

You are trapped by the words of your mouth.  You are ensnared with the words of your mouth. ^2

Do this now, my son, and deliver yourself, seeing you have come into the hand of your neighbor.  Go, humble yourself. Press your plea with your neighbor. ^3

Give no sleep to your eyes, nor slumber to your eyelids. ^4

Free yourself, like a gazelle from the hand of the hunter, like a bird from the snare of the fowler. ^5

Go to the ant, you sluggard.  Consider her ways, and be wise; ^6

which having no chief, overseer, or ruler, ^7

provides her bread in the summer, and gathers her food in the harvest. ^8

How long will you sleep, sluggard?  When will you arise out of your sleep? ^9

A little sleep, a little slumber, a little folding of the hands to sleep: ^10

so your poverty will come as a robber, and your scarcity as an armed man. ^11

A worthless person, a man of iniquity, is he who walks with a perverse mouth; ^12

who winks with his eyes, who signals with his feet, who motions with his fingers; ^13

in whose heart is perverseness, who devises evil continually, who always sows discord. ^14

Therefore his calamity will come suddenly.  He will be broken suddenly, and that without remedy. ^15

There are six things which Yahweh hates; yes, seven which are an abomination to him: ^16

haughty eyes, a lying tongue, hands that shed innocent blood; ^17

a heart that devises wicked schemes, feet that are swift in running to mischief, ^18

a false witness who utters lies, and he who sows discord among brothers. ^19

My son, keep your father's commandment, and don't forsake your mother's teaching. ^20

Bind them continually on your heart.  Tie them around your neck. ^21

When you walk, it will lead you.  When you sleep, it will watch over you.  When you awake, it will talk with you. ^22

For the commandment is a lamp, and the law is light. Reproofs of instruction are the way of life, ^23

to keep you from the immoral woman, from the flattery of the wayward wife's tongue. ^24

Don't lust after her beauty in your heart, neither let her captivate you with her eyelids. ^25

For a prostitute reduces you to a piece of bread. The adulteress hunts for your precious life. ^26

Can a man scoop fire into his lap, and his clothes not be burned? ^27

Or can one walk on hot coals, and his feet not be scorched? ^28

So is he who goes in to his neighbor's wife.  Whoever touches her will not be unpunished. ^29

Men don't despise a thief, if he steals to satisfy himself when he is hungry: ^30

but if he is found, he shall restore seven times. He shall give all the wealth of his house. ^31

He who commits adultery with a woman is void of understanding. He who does it destroys his own soul. ^32

He will get wounds and dishonor.  His reproach will not be wiped away. ^33

For jealousy arouses the fury of the husband.  He won't spare in the day of vengeance. ^34

He won't regard any ransom, neither will he rest content, though you give many gifts. ^35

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