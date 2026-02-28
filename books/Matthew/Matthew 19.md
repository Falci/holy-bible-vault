---
type: chapter
book: Matthew 
book_id: 40 
chapter: 19
verses: 30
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
## Chapter 19
It happened when [[people/YHVH|Jesus]] had finished these words, he departed from Galilee, and came into the borders of Judea beyond the Jordan. ^1

Great multitudes followed him, and he healed them there. ^2

Pharisees came to him, testing him, and saying, "Is it lawful for a man to divorce his wife for any reason?" ^3

He answered, "Haven't you read that he who made them from the beginning made them male and female,{Genesis 1:27} ^4

and said, 'For this cause a man shall leave his father and mother, and shall join to his wife; and the two shall become one flesh?'{Genesis 2:24} ^5

So that they are no more two, but one flesh.  What therefore [[people/YHVH|God]] has joined together, don't let man tear apart." ^6

They asked him, "Why then did [[people/Moses|Moses]] command us to give her a bill of divorce, and divorce her?" ^7

He said to them, "[[people/Moses|Moses]], because of the hardness of your hearts, allowed you to divorce your wives, but from the beginning it has not been so. ^8

I tell you that whoever divorces his wife, except for sexual immorality, and marries another, commits adultery; and he who marries her when she is divorced commits adultery." ^9

His disciples said to him, "If this is the case of the man with his wife, it is not expedient to marry." ^10

But he said to them, "Not all men can receive this saying, but those to whom it is given. ^11

For there are eunuchs who were born that way from their mother's womb, and there are eunuchs who were made eunuchs by men; and there are eunuchs who made themselves eunuchs for the Kingdom of Heaven's sake.  He who is able to receive it, let him receive it." ^12

Then little children were brought to him, that he should lay his hands on them and pray; and the disciples rebuked them. ^13

But [[people/YHVH|Jesus]] said, "Allow the little children, and don't forbid them to come to me; for the Kingdom of Heaven belongs to ones like these." ^14

He laid his hands on them, and departed from there. ^15

Behold, one came to him and said, "Good teacher, what good thing shall I do, that I may have eternal life?" ^16

He said to him, "Why do you call me good?  No one is good but one, that is, God.  But if you want to enter into life, keep the commandments." ^17

He said to him, "Which ones?"  [[people/YHVH|Jesus]] said, "'You shall not murder.' 'You shall not commit adultery.'  'You shall not steal.' 'You shall not offer false testimony.' ^18

'Honor your father and mother.'{Exodus 20:12-16; Deuteronomy 5:16-20} And, 'You shall love your neighbor as yourself.'"{Leviticus 19:18} ^19

The young man said to him, "All these things I have observed from my youth.  What do I still lack?" ^20

[[people/YHVH|Jesus]] said to him, "If you want to be perfect, go, sell what you have, and give to the poor, and you will have treasure in heaven; and come, follow me." ^21

But when the young man heard the saying, he went away sad, for he was one who had great possessions. ^22

[[people/YHVH|Jesus]] said to his disciples, "Most certainly I say to you, a rich man will enter into the Kingdom of Heaven with difficulty. ^23

Again I tell you, it is easier for a camel to go through a needle's eye, than for a rich man to enter into the Kingdom of [[people/YHVH|God]]." ^24

When the disciples heard it, they were exceedingly astonished, saying, "Who then can be saved?" ^25

Looking at them, [[people/YHVH|Jesus]] said, "With men this is impossible, but with [[people/YHVH|God]] all things are possible." ^26

Then [[people/Simon|Peter]] answered, "Behold, we have left everything, and followed you.  What then will we have?" ^27

[[people/YHVH|Jesus]] said to them, "Most certainly I tell you that you who have followed me, in the regeneration when the [[people/YHVH|Son of Man]] will sit on the throne of his glory, you also will sit on twelve thrones, judging the twelve tribes of Israel. ^28

Everyone who has left houses, or brothers, or sisters, or father, or mother, or wife, or children, or lands, for my name's sake, will receive one hundred times, and will inherit eternal life. ^29

But many will be last who are first; and first who are last. ^30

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