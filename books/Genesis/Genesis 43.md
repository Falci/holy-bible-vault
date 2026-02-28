---
type: chapter
book: Genesis 
book_id: 1 
chapter: 43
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
## Chapter 43
The famine was severe in the land. ^1

It happened, when they had eaten up the grain which they had brought out of Egypt, their father said to them, "Go again, buy us a little more food." ^2

[[people/Judah|Judah]] spoke to him, saying, "The man solemnly warned us, saying, 'You shall not see my face, unless your brother is with you.' ^3

If you'll send our brother with us, we'll go down and buy you food, ^4

but if you'll not send him, we'll not go down, for the man said to us, 'You shall not see my face, unless your brother is with you.'" ^5

[[people/Jacob|Israel]] said, "Why did you treat me so badly, telling the man that you had another brother?" ^6

They said, "The man asked directly concerning ourselves, and concerning our relatives, saying, 'Is your father still alive? Have you another brother?'  We just answered his questions. Is there any way we could know that he would say, 'Bring your brother down?'" ^7

[[people/Judah|Judah]] said to [[people/Jacob|Israel]], his father, "Send the boy with me, and we'll get up and go, so that we may live, and not die, both we, and you, and also our little ones. ^8

I'll be collateral for him.  From my hand will you require him. If I don't bring him to you, and set him before you, then let me bear the blame forever, ^9

for if we hadn't delayed, surely we would have returned a second time by now." ^10

Their father, [[people/Jacob|Israel]], said to them, "If it must be so, then do this. Take from the choice fruits of the land in your bags, and carry down a present for the man, a little balm, a little honey, spices and myrrh, nuts, and almonds; ^11

and take double money in your hand, and take back the money that was returned in the mouth of your sacks. Perhaps it was an oversight. ^12

Take your brother also, get up, and return to the man. ^13

May [[people/YHVH|God Almighty]] give you mercy before the man, that he may release to you your other brother and [[people/Benjamin|Benjamin]]. If I am bereaved of my children, I am bereaved." ^14

The men took that present, and they took double money in their hand, and [[people/Benjamin|Benjamin]]; and got up, went down to Egypt, and stood before [[people/Joseph|Joseph]]. ^15

When [[people/Joseph|Joseph]] saw [[people/Benjamin|Benjamin]] with them, he said to the steward of his house, "Bring the men into the house, and butcher an animal, and make ready; for the men will dine with me at noon." ^16

The man did as [[people/Joseph|Joseph]] commanded, and the man brought the men to Joseph's house. ^17

The men were afraid, because they were brought to [[people/Joseph|Joseph]]'s house; and they said, "Because of the money that was returned in our sacks at the first time, we're brought in; that he may seek occasion against us, attack us, and seize us as slaves, along with our donkeys." ^18

They came near to the steward of [[people/Joseph|Joseph]]'s house, and they spoke to him at the door of the house, ^19

and said, "Oh, my lord, we indeed came down the first time to buy food. ^20

When we came to the lodging place, we opened our sacks, and behold, every man's money was in the mouth of his sack, our money in full weight.  We have brought it back in our hand. ^21

We have brought down other money in our hand to buy food. We don't know who put our money in our sacks." ^22

He said, "Peace be to you.  Don't be afraid.  Your [[people/YHVH|God]], and the God of your father, has given you treasure in your sacks. I received your money."  He brought [[people/Simeon|Simeon]] out to them. ^23

The man brought the men into [[people/Joseph|Joseph]]'s house, and gave them water, and they washed their feet.  He gave their donkeys fodder. ^24

They made ready the present for [[people/Joseph|Joseph]]'s coming at noon, for they heard that they should eat bread there. ^25

When [[people/Joseph|Joseph]] came home, they brought him the present which was in their hand into the house, and bowed themselves down to him to the earth. ^26

He asked them of their welfare, and said, "Is your father well, the old man of whom you spoke?  Is he yet alive?" ^27

They said, "Your servant, our father, is well.  He is still alive." They bowed the head, and did homage. ^28

He lifted up his eyes, and saw [[people/Benjamin|Benjamin]], his brother, his mother's son, and said, "Is this your youngest brother, of whom you spoke to me?"  He said, "[[people/YHVH|God]] be gracious to you, my son." ^29

[[people/Joseph|Joseph]] hurried, for his heart yearned over his brother; and he sought a place to weep.  He entered into his room, and wept there. ^30

He washed his face, and came out.  He controlled himself, and said, "Serve the meal." ^31

They served him by himself, and them by themselves, and the Egyptians, that ate with him, by themselves, because the Egyptians don't eat bread with the Hebrews, for that is an abomination to the Egyptians. ^32

They sat before him, the firstborn according to his birthright, and the youngest according to his youth, and the men marveled one with another. ^33

He sent portions to them from before him, but [[people/Benjamin|Benjamin]]'s portion was five times as much as any of theirs. They drank, and were merry with him. ^34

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