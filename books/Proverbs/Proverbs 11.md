---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 11
verses: 31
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
## Chapter 11
A false balance is an abomination to Yahweh, but accurate weights are his delight. ^1

When pride comes, then comes shame, but with humility comes wisdom. ^2

The integrity of the upright shall guide them, but the perverseness of the treacherous shall destroy them. ^3

Riches don't profit in the day of wrath, but righteousness delivers from death. ^4

The righteousness of the blameless will direct his way, but the wicked shall fall by his own wickedness. ^5

The righteousness of the upright shall deliver them, but the unfaithful will be trapped by evil desires. ^6

When a wicked man dies, hope perishes, and expectation of power comes to nothing. ^7

A righteous person is delivered out of trouble, and the wicked takes his place. ^8

With his mouth the godless man destroys his neighbor, but the righteous will be delivered through knowledge. ^9

When it goes well with the righteous, the city rejoices. When the wicked perish, there is shouting. ^10

By the blessing of the upright, the city is exalted, but it is overthrown by the mouth of the wicked. ^11

One who despises his neighbor is void of wisdom, but a man of understanding holds his peace. ^12

One who brings gossip betrays a confidence, but one who is of a trustworthy spirit is one who keeps a secret. ^13

Where there is no wise guidance, the nation falls, but in the multitude of counselors there is victory. ^14

He who is collateral for a stranger will suffer for it, but he who refuses pledges of collateral is secure. ^15

A gracious woman obtains honor, but violent men obtain riches. ^16

The merciful man does good to his own soul, but he who is cruel troubles his own flesh. ^17

Wicked people earn deceitful wages, but one who sows righteousness reaps a sure reward. ^18

He who is truly righteous gets life.  He who pursues evil gets death. ^19

Those who are perverse in heart are an abomination to Yahweh, but those whose ways are blameless are his delight. ^20

Most certainly, the evil man will not be unpunished, but the seed of the righteous will be delivered. ^21

Like a gold ring in a pig's snout, is a beautiful woman who lacks discretion. ^22

The desire of the righteous is only good.  The expectation of the wicked is wrath. ^23

There is one who scatters, and increases yet more. There is one who withholds more than is appropriate, but gains poverty. ^24

The liberal soul shall be made fat.  He who waters shall be watered also himself. ^25

People curse someone who withholds grain, but blessing will be on the head of him who sells it. ^26

He who diligently seeks good seeks favor, but he who searches after evil, it shall come to him. ^27

He who trusts in his riches will fall, but the righteous shall flourish as the green leaf. ^28

He who troubles his own house shall inherit the wind. The foolish shall be servant to the wise of heart. ^29

The fruit of the righteous is a tree of life.  He who is wise wins souls. ^30

Behold, the righteous shall be repaid in the earth; how much more the wicked and the sinner! ^31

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