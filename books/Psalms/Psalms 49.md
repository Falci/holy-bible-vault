---
type: chapter
book: Psalms 
book_id: 19 
chapter: 49
verses: 20
---
# Psalms 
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
## Chapter 49
<<For the Chief Musician.  A Psalm by the sons of Korah.>> Hear this, all you peoples.  Listen, all you inhabitants of the world, ^1

both low and high, rich and poor together. ^2

My mouth will speak words of wisdom.  My heart shall utter understanding. ^3

I will incline my ear to a proverb.  I will open my riddle on the harp. ^4

Why should I fear in the days of evil, when iniquity at my heels surrounds me? ^5

Those who trust in their wealth, and boast in the multitude of their riches-- ^6

none of them can by any means redeem his brother, nor give [[people/YHVH|God]] a ransom for him. ^7

For the redemption of their life is costly, no payment is ever enough, ^8

That he should live on forever, that he should not see corruption. ^9

For he sees that wise men die; likewise the fool and the senseless perish, and leave their wealth to others. ^10

Their inward thought is that their houses will endure forever, and their dwelling places to all generations.  They name their lands after themselves. ^11

But man, despite his riches, doesn't endure.  He is like the animals that perish. ^12

This is the destiny of those who are foolish, and of those who approve their sayings.  Selah. ^13

They are appointed as a flock for Sheol.  Death shall be their shepherd.  The upright shall have dominion over them in the morning.  Their beauty shall decay in Sheol, far from their mansion. ^14

But [[people/YHVH|God]] will redeem my soul from the power of Sheol, for he will receive me.  Selah. ^15

Don't be afraid when a man is made rich, when the glory of his house is increased. ^16

For when he dies he shall carry nothing away.  His glory shall not descend after him. ^17

Though while he lived he blessed his soul--and men praise you when you do well for yourself-- ^18

he shall go to the generation of his fathers.  They shall never see the light. ^19

A man who has riches without understanding, is like the animals that perish. ^20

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