---
type: chapter
book: Luke 
book_id: 42 
chapter: 20
verses: 47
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
## Chapter 20
It happened on one of those days, as he was teaching the people in the temple and preaching the Good News, that the {TR adds "chief"}priests and scribes came to him with the elders. ^1

They asked him, "Tell us:  by what authority do you do these things? Or who is giving you this authority?" ^2

He answered them, "I also will ask you one question.  Tell me: ^3

the baptism of [[people/John|John]], was it from heaven, or from men?" ^4

They reasoned with themselves, saying, "If we say, 'From heaven,' he will say, 'Why didn't you believe him?' ^5

But if we say, 'From men,' all the people will stone us, for they are persuaded that [[people/John|John]] was a prophet." ^6

They answered that they didn't know where it was from. ^7

[[people/YHVH|Jesus]] said to them, "Neither will I tell you by what authority I do these things." ^8

He began to tell the people this parable.  "A {NU (in brackets) and TR add "certain"}man planted a vineyard, and rented it out to some farmers, and went into another country for a long time. ^9

At the proper season, he sent a servant to the farmers to collect his share of the fruit of the vineyard. But the farmers beat him, and sent him away empty. ^10

He sent yet another servant, and they also beat him, and treated him shamefully, and sent him away empty. ^11

He sent yet a third, and they also wounded him, and threw him out. ^12

The lord of the vineyard said, 'What shall I do? I will send my beloved son.  It may be that seeing him, they will respect him.' ^13

"But when the farmers saw him, they reasoned among themselves, saying, 'This is the heir.  Come, let's kill him, that the inheritance may be ours.' ^14

They threw him out of the vineyard, and killed him. What therefore will the lord of the vineyard do to them? ^15

He will come and destroy these farmers, and will give the vineyard to others."  When they heard it, they said, "May it never be!" ^16

But he looked at them, and said, "Then what is this that is written, 'The stone which the builders rejected, the same was made the chief cornerstone?'{Psalm 118:22} ^17

Everyone who falls on that stone will be broken to pieces, but it will crush whomever it falls on to dust." ^18

The chief priests and the scribes sought to lay hands on him that very hour, but they feared the people--for they knew he had spoken this parable against them. ^19

They watched him, and sent out spies, who pretended to be righteous, that they might trap him in something he said, so as to deliver him up to the power and authority of the governor. ^20

They asked him, "[[people/YHVH|Teacher]], we know that you say and teach what is right, and aren't partial to anyone, but truly teach the way of [[people/YHVH|God]]. ^21

Is it lawful for us to pay taxes to [[people/Caesar|Caesar]], or not?" ^22

But he perceived their craftiness, and said to them, "Why do you test me? ^23

Show me a denarius.  Whose image and inscription are on it?" They answered, "[[people/Caesar|Caesar]]'s." ^24

He said to them, "Then give to [[people/Caesar|Caesar]] the things that are Caesar's, and to [[people/YHVH|God]] the things that are God's." ^25

They weren't able to trap him in his words before the people. They marveled at his answer, and were silent. ^26

Some of the Sadducees came to him, those who deny that there is a resurrection. ^27

They asked him, "[[people/YHVH|Teacher]], [[people/Moses|Moses]] wrote to us that if a man's brother dies having a wife, and he is childless, his brother should take the wife, and raise up children for his brother. ^28

There were therefore seven brothers.  The first took a wife, and died childless. ^29

The second took her as wife, and he died childless. ^30

The third took her, and likewise the seven all left no children, and died. ^31

Afterward the woman also died. ^32

Therefore in the resurrection whose wife of them will she be? For the seven had her as a wife." ^33

[[people/YHVH|Jesus]] said to them, "The children of this age marry, and are given in marriage. ^34

But those who are considered worthy to attain to that age and the resurrection from the dead, neither marry, nor are given in marriage. ^35

For they can't die any more, for they are like the angels, and are children of [[people/YHVH|God]], being children of the resurrection. ^36

But that the dead are raised, even [[people/Moses|Moses]] showed at the bush, when he called the Lord 'The God of Abraham, the God of Isaac, and the God of Jacob.'{Exodus 3:6} ^37

Now he is not the [[people/YHVH|God]] of the dead, but of the living, for all are alive to him." ^38

Some of the scribes answered, "[[people/YHVH|Teacher]], you speak well." ^39

They didn't dare to ask him any more questions. ^40

He said to them, "Why do they say that the [[people/YHVH|Christ]] is [[people/David|David]]'s son? ^41

[[people/David|David]] himself says in the book of Psalms, 'The [[people/YHVH|Lord]] said to my Lord, "Sit at my right hand, ^42

until I make your enemies the footstool of your feet."'{Psalm 110:1} ^43

"[[people/David|David]] therefore calls him [[people/YHVH|Lord]], so how is he his son?" ^44

In the hearing of all the people, he said to his disciples, ^45

"Beware of the scribes, who like to walk in long robes, and love greetings in the marketplaces, the best seats in the synagogues, and the best places at feasts; ^46

who devour widows' houses, and for a pretense make long prayers: these will receive greater condemnation." ^47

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