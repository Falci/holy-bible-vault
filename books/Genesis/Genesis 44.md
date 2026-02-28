---
type: chapter
book: Genesis 
book_id: 1 
chapter: 44
verses: 34
---
# Genesis 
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
## Chapter 44
He commanded the steward of his house, saying, "Fill the men's sacks with food, as much as they can carry, and put every man's money in his sack's mouth. ^1

Put my cup, the silver cup, in the sack's mouth of the youngest, with his grain money."  He did according to the word that [[people/Joseph|Joseph]] had spoken. ^2

As soon as the morning was light, the men were sent away, they and their donkeys. ^3

When they had gone out of the city, and were not yet far off, [[people/Joseph|Joseph]] said to his steward, "Up, follow after the men. When you overtake them, ask them, 'Why have you rewarded evil for good? ^4

Isn't this that from which my lord drinks, and by which he indeed divines?  You have done evil in so doing.'" ^5

He overtook them, and he spoke these words to them. ^6

They said to him, "Why does my lord speak such words as these? Far be it from your servants that they should do such a thing! ^7

Behold, the money, which we found in our sacks' mouths, we brought again to you out of the land of Canaan.  How then should we steal silver or gold out of your lord's house? ^8

With whoever of your servants it be found, let him die, and we also will be my lord's bondservants." ^9

He said, "Now also let it be according to your words: he with whom it is found will be my bondservant; and you will be blameless." ^10

Then they hurried, and every man took his sack down to the ground, and every man opened his sack. ^11

He searched, beginning with the eldest, and ending at the youngest. The cup was found in [[people/Benjamin|Benjamin]]'s sack. ^12

Then they tore their clothes, and every man loaded his donkey, and returned to the city. ^13

[[people/Judah|Judah]] and his brothers came to [[people/Joseph|Joseph]]'s house, and he was still there.  They fell on the ground before him. ^14

[[people/Joseph|Joseph]] said to them, "What deed is this that you have done? Don't you know that such a man as I can indeed divine?" ^15

[[people/Judah|Judah]] said, "What will we tell my lord?  What will we speak? Or how will we clear ourselves?  [[people/YHVH|God]] has found out the iniquity of your servants.  Behold, we are my lord's bondservants, both we, and he also in whose hand the cup is found." ^16

He said, "Far be it from me that I should do so.  The man in whose hand the cup is found, he will be my bondservant; but as for you, go up in peace to your father." ^17

Then [[people/Judah|Judah]] came near to him, and said, "Oh, my lord, please let your servant speak a word in my lord's ears, and don't let your anger burn against your servant; for you are even as [[people/Pharaoh_2|Pharaoh]]. ^18

My lord asked his servants, saying, 'Have you a father, or a brother?' ^19

We said to my lord, 'We have a father, an old man, and a child of his old age, a little one; and his brother is dead, and he alone is left of his mother; and his father loves him.' ^20

You said to your servants, 'Bring him down to me, that I may set my eyes on him.' ^21

We said to my lord, 'The boy can't leave his father: for if he should leave his father, his father would die.' ^22

You said to your servants, 'Unless your youngest brother comes down with you, you will see my face no more.' ^23

It happened when we came up to your servant my father, we told him the words of my lord. ^24

Our father said, 'Go again, buy us a little food.' ^25

We said, 'We can't go down.  If our youngest brother is with us, then we will go down:  for we may not see the man's face, unless our youngest brother is with us.' ^26

Your servant, my father, said to us, 'You know that my wife bore me two sons: ^27

and the one went out from me, and I said, "Surely he is torn in pieces;" and I haven't seen him since. ^28

If you take this one also from me, and harm happens to him, you will bring down my gray hairs with sorrow to Sheol.' ^29

Now therefore when I come to your servant my father, and the boy is not with us; seeing that his life is bound up in the boy's life; ^30

it will happen, when he sees that the boy is no more, that he will die.  Your servants will bring down the gray hairs of your servant, our father, with sorrow to Sheol. ^31

For your servant became collateral for the boy to my father, saying, 'If I don't bring him to you, then I will bear the blame to my father forever.' ^32

Now therefore, please let your servant stay instead of the boy, a bondservant to my lord; and let the boy go up with his brothers. ^33

For how will I go up to my father, if the boy isn't with me?-- lest I see the evil that will come on my father." ^34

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