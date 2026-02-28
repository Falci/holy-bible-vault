---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 17
verses: 28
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
## Chapter 17
Better is a dry morsel with quietness, than a house full of feasting with strife. ^1

A servant who deals wisely will rule over a son who causes shame, and shall have a part in the inheritance among the brothers. ^2

The refining pot is for silver, and the furnace for gold, but Yahweh tests the hearts. ^3

An evil-doer heeds wicked lips.  A liar gives ear to a mischievous tongue. ^4

Whoever mocks the poor reproaches his [[people/YHVH|Maker]].  He who is glad at calamity shall not be unpunished. ^5

Children's children are the crown of old men; the glory of children are their parents. ^6

Arrogant speech isn't fitting for a fool, much less do lying lips fit a prince. ^7

A bribe is a precious stone in the eyes of him who gives it; wherever he turns, he prospers. ^8

He who covers an offense promotes love; but he who repeats a matter separates best friends. ^9

A rebuke enters deeper into one who has understanding than a hundred lashes into a fool. ^10

An evil man seeks only rebellion; therefore a cruel messenger shall be sent against him. ^11

Let a bear robbed of her cubs meet a man, rather than a fool in his folly. ^12

Whoever rewards evil for good, evil shall not depart from his house. ^13

The beginning of strife is like breaching a dam, therefore stop contention before quarreling breaks out. ^14

He who justifies the wicked, and he who condemns the righteous, both of them alike are an abomination to Yahweh. ^15

Why is there money in the hand of a fool to buy wisdom, seeing he has no understanding? ^16

A friend loves at all times; and a brother is born for adversity. ^17

A man void of understanding strikes hands, and becomes collateral in the presence of his neighbor. ^18

He who loves disobedience loves strife.  One who builds a high gate seeks destruction. ^19

One who has a perverse heart doesn't find prosperity, and one who has a deceitful tongue falls into trouble. ^20

He who becomes the father of a fool grieves.  The father of a fool has no joy. ^21

A cheerful heart makes good medicine, but a crushed spirit dries up the bones. ^22

A wicked man receives a bribe in secret, to pervert the ways of justice. ^23

Wisdom is before the face of one who has understanding, but the eyes of a fool wander to the ends of the earth. ^24

A foolish son brings grief to his father, and bitterness to her who bore him. ^25

Also to punish the righteous is not good, nor to flog officials for their integrity. ^26

He who spares his words has knowledge.  He who is even tempered is a man of understanding. ^27

Even a fool, when he keeps silent, is counted wise. When he shuts his lips, he is thought to be discerning. ^28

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