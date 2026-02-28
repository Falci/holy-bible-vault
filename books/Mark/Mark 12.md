---
type: chapter
book: Mark 
book_id: 41 
chapter: 12
verses: 44
---
# Mark 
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
## Chapter 12
He began to speak to them in parables.  "A man planted a vineyard, put a hedge around it, dug a pit for the winepress, built a tower, rented it out to a farmer, and went into another country. ^1

When it was time, he sent a servant to the farmer to get from the farmer his share of the fruit of the vineyard. ^2

They took him, beat him, and sent him away empty. ^3

Again, he sent another servant to them; and they threw stones at him, wounded him in the head, and sent him away shamefully treated. ^4

Again he sent another; and they killed him; and many others, beating some, and killing some. ^5

Therefore still having one, his beloved son, he sent him last to them, saying, 'They will respect my son.' ^6

But those farmers said among themselves, 'This is the heir. Come, let's kill him, and the inheritance will be ours.' ^7

They took him, killed him, and cast him out of the vineyard. ^8

What therefore will the lord of the vineyard do?  He will come and destroy the farmers, and will give the vineyard to others. ^9

Haven't you even read this Scripture:  'The stone which the builders rejected, the same was made the head of the corner. ^10

This was from the Lord, it is marvelous in our eyes'?"{Psalm 118:22-23} ^11

They tried to seize him, but they feared the multitude; for they perceived that he spoke the parable against them. They left him, and went away. ^12

They sent some of the Pharisees and of the Herodians to him, that they might trap him with words. ^13

When they had come, they asked him, "[[people/YHVH|Teacher]], we know that you are honest, and don't defer to anyone; for you aren't partial to anyone, but truly teach the way of [[people/YHVH|God]]. Is it lawful to pay taxes to [[people/Caesar|Caesar]], or not? ^14

Shall we give, or shall we not give?"  But he, knowing their hypocrisy, said to them, "Why do you test me? Bring me a denarius, that I may see it." ^15

They brought it.  He said to them, "Whose is this image and inscription?"  They said to him, "[[people/Caesar|Caesar]]'s." ^16

[[people/YHVH|Jesus]] answered them, "Render to [[people/Caesar|Caesar]] the things that are Caesar's, and to [[people/YHVH|God]] the things that are God's." They marveled greatly at him. ^17

There came to him Sadducees, who say that there is no resurrection. They asked him, saying, ^18

"[[people/YHVH|Teacher]], [[people/Moses|Moses]] wrote to us, 'If a man's brother dies, and leaves a wife behind him, and leaves no children, that his brother should take his wife, and raise up offspring for his brother.' ^19

There were seven brothers.  The first took a wife, and dying left no offspring. ^20

The second took her, and died, leaving no children behind him. The third likewise; ^21

and the seven took her and left no children.  Last of all the woman also died. ^22

In the resurrection, when they rise, whose wife will she be of them? For the seven had her as a wife." ^23

[[people/YHVH|Jesus]] answered them, "Isn't this because you are mistaken, not knowing the Scriptures, nor the power of [[people/YHVH|God]]? ^24

For when they will rise from the dead, they neither marry, nor are given in marriage, but are like angels in heaven. ^25

But about the dead, that they are raised; haven't you read in the book of [[people/Moses|Moses]], about the Bush, how [[people/YHVH|God]] spoke to him, saying, 'I am [[people/YHVH|the God of Abraham, the God of Isaac, and the God of Jacob]]'{Exodus 3:6}? ^26

He is not the [[people/YHVH|God]] of the dead, but of the living. You are therefore badly mistaken." ^27

One of the scribes came, and heard them questioning together. Knowing that he had answered them well, asked him, "Which commandment is the greatest of all?" ^28

[[people/YHVH|Jesus]] answered, "The greatest is, 'Hear, [[people/Jacob|Israel]], the Lord our [[people/YHVH|God]], the Lord is one: ^29

you shall love the Lord your [[people/YHVH|God]] with all your heart, and with all your soul, and with all your mind, and with all your strength.'{Deuteronomy 6:4-5} This is the first commandment. ^30

The second is like this, 'You shall love your neighbor as yourself.'{Leviticus 19:18} There is no other commandment greater than these." ^31

The scribe said to him, "Truly, teacher, you have said well that he is one, and there is none other but he, ^32

and to love him with all the heart, and with all the understanding, with all the soul, and with all the strength, and to love his neighbor as himself, is more important than all whole burnt offerings and sacrifices." ^33

When [[people/YHVH|Jesus]] saw that he answered wisely, he said to him, "You are not far from the Kingdom of [[people/YHVH|God]]."  No one dared ask him any question after that. ^34

[[people/YHVH|Jesus]] responded, as he taught in the temple, "How is it that the scribes say that the [[people/YHVH|Christ]] is the son of David? ^35

For [[people/David|David]] himself said in the Holy Spirit, 'The [[people/YHVH|Lord]] said to my Lord, "Sit at my right hand, until I make your enemies the footstool of your feet."'{Psalm 110:1} ^36

Therefore [[people/David|David]] himself calls him [[people/YHVH|Lord]], so how can he be his son?" The common people heard him gladly. ^37

In his teaching he said to them, "Beware of the scribes, who like to walk in long robes, and to get greetings in the marketplaces, ^38

and the best seats in the synagogues, and the best places at feasts: ^39

those who devour widows' houses, and for a pretense make long prayers.  These will receive greater condemnation." ^40

Jesus sat down opposite the treasury, and saw how the multitude cast money into the treasury.  Many who were rich cast in much. ^41

A poor widow came, and she cast in two small brass coins,{literally, lepta (or widow's mites).  Lepta are very small brass coins worth half a quadrans each, which is a quarter of the copper assarion. Lepta are worth less than 1% of an agricultural worker's daily wages.} which equal a quadrans coin.{A quadrans is a coin worth about 1/64 of a denarius.  A denarius is about one day's wages for an agricultural laborer.} ^42

He called his disciples to himself, and said to them, "Most certainly I tell you, this poor widow gave more than all those who are giving into the treasury, ^43

for they all gave out of their abundance, but she, out of her poverty, gave all that she had to live on." ^44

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