---
type: chapter
book: Mark 
book_id: 41 
chapter: 11
verses: 33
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
## Chapter 11
When they drew near to Jerusalem, to Bethsphage{TR & NU read "Bethphage" instead of "Bethsphage"} and Bethany, at the Mount of Olives, he sent two of his disciples, ^1

and said to them, "Go your way into the village that is opposite you.  Immediately as you enter into it, you will find a young donkey tied, on which no one has sat. Untie him, and bring him. ^2

If anyone asks you, 'Why are you doing this?' say, 'The [[people/YHVH|Lord]] needs him;' and immediately he will send him back here." ^3

They went away, and found a young donkey tied at the door outside in the open street, and they untied him. ^4

Some of those who stood there asked them, "What are you doing, untying the young donkey?" ^5

They said to them just as [[people/YHVH|Jesus]] had said, and they let them go. ^6

They brought the young donkey to [[people/YHVH|Jesus]], and threw their garments on it, and Jesus sat on it. ^7

Many spread their garments on the way, and others were cutting down branches from the trees, and spreading them on the road. ^8

Those who went in front, and those who followed, cried out, "Hosanna{"Hosanna" means "save us" or "help us, we pray."}! Blessed is he who comes in the name of the Lord!{Psalm 118:25-26} ^9

Blessed is the kingdom of our father [[people/David|David]] that is coming in the name of the Lord!  Hosanna in the highest!" ^10

[[people/YHVH|Jesus]] entered into the temple in Jerusalem.  When he had looked around at everything, it being now evening, he went out to Bethany with the twelve. ^11

The next day, when they had come out from Bethany, he was hungry. ^12

Seeing a fig tree afar off having leaves, he came to see if perhaps he might find anything on it.  When he came to it, he found nothing but leaves, for it was not the season for figs. ^13

Jesus told it, "May no one ever eat fruit from you again!" and his disciples heard it. ^14

They came to Jerusalem, and Jesus entered into the temple, and began to throw out those who sold and those who bought in the temple, and overthrew the tables of the money changers, and the seats of those who sold the doves. ^15

He would not allow anyone to carry a container through the temple. ^16

He taught, saying to them, "Isn't it written, 'My house will be called a house of prayer for all the nations?'{Isaiah 56:7} But you have made it a den of robbers!"{Jeremiah 7:11} ^17

The chief priests and the scribes heard it, and sought how they might destroy him.  For they feared him, because all the multitude was astonished at his teaching. ^18

When evening came, he went out of the city. ^19

As they passed by in the morning, they saw the fig tree withered away from the roots. ^20

[[people/Simon|Peter]], remembering, said to him, "[[people/YHVH|Rabbi]], look!  The fig tree which you cursed has withered away." ^21

[[people/YHVH|Jesus]] answered them, "Have faith in [[people/YHVH|God]]. ^22

For most certainly I tell you, whoever may tell this mountain, 'Be taken up and cast into the sea,' and doesn't doubt in his heart, but believes that what he says is happening; he shall have whatever he says. ^23

Therefore I tell you, all things whatever you pray and ask for, believe that you have received them, and you shall have them. ^24

Whenever you stand praying, forgive, if you have anything against anyone; so that your Father, who is in heaven, may also forgive you your transgressions. ^25

But if you do not forgive, neither will your [[people/YHVH_2|Father in heaven]] forgive your transgressions." ^26

They came again to Jerusalem, and as he was walking in the temple, the chief priests, and the scribes, and the elders came to him, ^27

and they began saying to him, "By what authority do you do these things?  Or who gave you this authority to do these things?" ^28

[[people/YHVH|Jesus]] said to them, "I will ask you one question.  Answer me, and I will tell you by what authority I do these things. ^29

The baptism of [[people/John|John]]--was it from heaven, or from men? Answer me." ^30

They reasoned with themselves, saying, "If we should say, 'From heaven;' he will say, 'Why then did you not believe him?' ^31

If we should say, 'From men'"--they feared the people, for all held [[people/John|John]] to really be a prophet. ^32

They answered [[people/YHVH|Jesus]], "We don't know."  Jesus said to them, "Neither do I tell you by what authority I do these things." ^33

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