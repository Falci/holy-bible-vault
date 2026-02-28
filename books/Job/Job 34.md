---
type: chapter
book: Job 
book_id: 18 
chapter: 34
verses: 37
---
# Job 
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
## Chapter 34
Moreover [[people/Elihu_5|Elihu]] answered, ^1

"Hear my words, you wise men.  Give ear to me, you who have knowledge. ^2

For the ear tries words, as the palate tastes food. ^3

Let us choose for us that which is right.  Let us know among ourselves what is good. ^4

For [[people/Job|Job]] has said, 'I am righteous, [[people/YHVH|God]] has taken away my right: ^5

Notwithstanding my right I am considered a liar. My wound is incurable, though I am without disobedience.' ^6

What man is like Job, who drinks scorn like water, ^7

Who goes in company with the workers of iniquity, and walks with wicked men? ^8

For he has said, 'It profits a man nothing that he should delight himself with [[people/YHVH|God]].' ^9

"Therefore listen to me, you men of understanding:  far be it from [[people/YHVH|God]], that he should do wickedness, from the [[people/YHVH|Almighty]], that he should commit iniquity. ^10

For the work of a man he will render to him, and cause every man to find according to his ways. ^11

Yes surely, [[people/YHVH|God]] will not do wickedly, neither will the [[people/YHVH|Almighty]] pervert justice. ^12

Who gave him a charge over the earth? or who has appointed him over the whole world? ^13

If he set his heart on himself, If he gathered to himself his spirit and his breath, ^14

all flesh would perish together, and man would turn again to dust. ^15

"If now you have understanding, hear this.  Listen to the voice of my words. ^16

Shall even one who hates justice govern?  Will you condemn him who is righteous and mighty?-- ^17

Who says to a king, 'Vile!' or to nobles, 'Wicked!'? ^18

Who doesn't respect the persons of princes, nor regards the rich more than the poor; for they all are the work of his hands. ^19

In a moment they die, even at midnight.  The people are shaken and pass away.  The mighty are taken away without a hand. ^20

"For his eyes are on the ways of a man.  He sees all his goings. ^21

There is no darkness, nor thick gloom, where the workers of iniquity may hide themselves. ^22

For he doesn't need to consider a man further, that he should go before [[people/YHVH|God]] in judgment. ^23

He breaks in pieces mighty men in ways past finding out, and sets others in their place. ^24

Therefore he takes knowledge of their works.  He overturns them in the night, so that they are destroyed. ^25

He strikes them as wicked men in the open sight of others; ^26

because they turned aside from following him, and wouldn't pay attention to any of his ways, ^27

so that they caused the cry of the poor to come to him. He heard the cry of the afflicted. ^28

When he gives quietness, who then can condemn?  When he hides his face, who then can see him?  Alike whether to a nation, or to a man, ^29

that the godless man may not reign, that there be no one to ensnare the people. ^30

"For has any said to [[people/YHVH|God]], 'I am guilty, but I will not offend any more. ^31

Teach me that which I don't see.  If I have done iniquity, I will do it no more'? ^32

Shall his recompense be as you desire, that you refuse it? For you must choose, and not I. Therefore speak what you know. ^33

Men of understanding will tell me, yes, every wise man who hears me: ^34

'[[people/Job|Job]] speaks without knowledge.  His words are without wisdom.' ^35

I wish that [[people/Job|Job]] were tried to the end, because of his answering like wicked men. ^36

For he adds rebellion to his sin.  He claps his hands among us, and multiplies his words against [[people/YHVH|God]]." ^37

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