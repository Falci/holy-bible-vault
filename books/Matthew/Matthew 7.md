---
type: chapter
book: Matthew 
book_id: 40 
chapter: 7
verses: 29
---
# Matthew 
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
"Don't judge, so that you won't be judged. ^1

For with whatever judgment you judge, you will be judged; and with whatever measure you measure, it will be measured to you. ^2

Why do you see the speck that is in your brother's eye, but don't consider the beam that is in your own eye? ^3

Or how will you tell your brother, 'Let me remove the speck from your eye;' and behold, the beam is in your own eye? ^4

You hypocrite!  First remove the beam out of your own eye, and then you can see clearly to remove the speck out of your brother's eye. ^5

"Don't give that which is holy to the dogs, neither throw your pearls before the pigs, lest perhaps they trample them under their feet, and turn and tear you to pieces. ^6

"Ask, and it will be given you.  Seek, and you will find. Knock, and it will be opened for you. ^7

For everyone who asks receives.  He who seeks finds. To him who knocks it will be opened. ^8

Or who is there among you, who, if his son asks him for bread, will give him a stone? ^9

Or if he asks for a fish, who will give him a serpent? ^10

If you then, being evil, know how to give good gifts to your children, how much more will your Father who is in heaven give good things to those who ask him! ^11

Therefore whatever you desire for men to do to you, you shall also do to them; for this is the law and the prophets. ^12

"Enter in by the narrow gate; for wide is the gate and broad is the way that leads to destruction, and many are those who enter in by it. ^13

How{TR reads "Because" instead of "How"} narrow is the gate, and restricted is the way that leads to life! Few are those who find it. ^14

"Beware of false prophets, who come to you in sheep's clothing, but inwardly are ravening wolves. ^15

By their fruits you will know them.  Do you gather grapes from thorns, or figs from thistles? ^16

Even so, every good tree produces good fruit; but the corrupt tree produces evil fruit. ^17

A good tree can't produce evil fruit, neither can a corrupt tree produce good fruit. ^18

Every tree that doesn't grow good fruit is cut down, and thrown into the fire. ^19

Therefore, by their fruits you will know them. ^20

Not everyone who says to me, '[[people/YHVH|Lord]], Lord,' will enter into the Kingdom of Heaven; but he who does the will of my Father who is in heaven. ^21

Many will tell me in that day, '[[people/YHVH|Lord]], Lord, didn't we prophesy in your name, in your name cast out demons, and in your name do many mighty works?' ^22

Then I will tell them, 'I never knew you.  Depart from me, you who work iniquity.' ^23

"Everyone therefore who hears these words of mine, and does them, I will liken him to a wise man, who built his house on a rock. ^24

The rain came down, the floods came, and the winds blew, and beat on that house; and it didn't fall, for it was founded on the rock. ^25

Everyone who hears these words of mine, and doesn't do them will be like a foolish man, who built his house on the sand. ^26

The rain came down, the floods came, and the winds blew, and beat on that house; and it fell--and great was its fall." ^27

It happened, when [[people/YHVH|Jesus]] had finished saying these things, that the multitudes were astonished at his teaching, ^28

for he taught them with authority, and not like the scribes. ^29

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