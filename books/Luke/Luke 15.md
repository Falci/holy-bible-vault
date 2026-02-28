---
type: chapter
book: Luke 
book_id: 42 
chapter: 15
verses: 32
---
# Luke 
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
## Chapter 15
Now all the tax collectors and sinners were coming close to him to hear him. ^1

The Pharisees and the scribes murmured, saying, "This man welcomes sinners, and eats with them." ^2

He told them this parable. ^3

"Which of you men, if you had one hundred sheep, and lost one of them, wouldn't leave the ninety-nine in the wilderness, and go after the one that was lost, until he found it? ^4

When he has found it, he carries it on his shoulders, rejoicing. ^5

When he comes home, he calls together his friends and his neighbors, saying to them, 'Rejoice with me, for I have found my sheep which was lost!' ^6

I tell you that even so there will be more joy in heaven over one sinner who repents, than over ninety-nine righteous people who need no repentance. ^7

Or what woman, if she had ten drachma{A drachma coin was worth about 2 days wages for an agricultural laborer.} coins, if she lost one drachma coin, wouldn't light a lamp, sweep the house, and seek diligently until she found it? ^8

When she has found it, she calls together her friends and neighbors, saying, 'Rejoice with me, for I have found the drachma which I had lost.' ^9

Even so, I tell you, there is joy in the presence of the angels of [[people/YHVH|God]] over one sinner repenting." ^10

He said, "A certain man had two sons. ^11

The younger of them said to his father, 'Father, give me my share of your property.'  He divided his livelihood between them. ^12

Not many days after, the younger son gathered all of this together and traveled into a far country.  There he wasted his property with riotous living. ^13

When he had spent all of it, there arose a severe famine in that country, and he began to be in need. ^14

He went and joined himself to one of the citizens of that country, and he sent him into his fields to feed pigs. ^15

He wanted to fill his belly with the husks that the pigs ate, but no one gave him any. ^16

But when he came to himself he said, 'How many hired servants of my father's have bread enough to spare, and I'm dying with hunger! ^17

I will get up and go to my father, and will tell him, "Father, I have sinned against heaven, and in your sight. ^18

I am no more worthy to be called your son.  Make me as one of your hired servants."' ^19

"He arose, and came to his father.  But while he was still far off, his father saw him, and was moved with compassion, and ran, and fell on his neck, and kissed him. ^20

The son said to him, 'Father, I have sinned against heaven, and in your sight.  I am no longer worthy to be called your son.' ^21

"But the father said to his servants, 'Bring out the best robe, and put it on him.  Put a ring on his hand, and shoes on his feet. ^22

Bring the fattened calf, kill it, and let us eat, and celebrate; ^23

for this, my son, was dead, and is alive again.  He was lost, and is found.'  They began to celebrate. ^24

"Now his elder son was in the field.  As he came near to the house, he heard music and dancing. ^25

He called one of the servants to him, and asked what was going on. ^26

He said to him, 'Your brother has come, and your father has killed the fattened calf, because he has received him back safe and healthy.' ^27

But he was angry, and would not go in.  Therefore his father came out, and begged him. ^28

But he answered his father, 'Behold, these many years I have served you, and I never disobeyed a commandment of yours, but you never gave me a goat, that I might celebrate with my friends. ^29

But when this, your son, came, who has devoured your living with prostitutes, you killed the fattened calf for him.' ^30

"He said to him, 'Son, you are always with me, and all that is mine is yours. ^31

But it was appropriate to celebrate and be glad, for this, your brother, was dead, and is alive again.  He was lost, and is found.'" ^32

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