---
type: chapter
book: Luke 
book_id: 42 
chapter: 19
verses: 48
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
## Chapter 19
He entered and was passing through Jericho. ^1

There was a man named Zacchaeus.  He was a chief tax collector, and he was rich. ^2

He was trying to see who [[people/YHVH|Jesus]] was, and couldn't because of the crowd, because he was short. ^3

He ran on ahead, and climbed up into a sycamore tree to see him, for he was to pass that way. ^4

When [[people/YHVH|Jesus]] came to the place, he looked up and saw him, and said to him, "Zacchaeus, hurry and come down, for today I must stay at your house." ^5

He hurried, came down, and received him joyfully. ^6

When they saw it, they all murmured, saying, "He has gone in to lodge with a man who is a sinner." ^7

Zacchaeus stood and said to the [[people/YHVH|Lord]], "Behold, Lord, half of my goods I give to the poor.  If I have wrongfully exacted anything of anyone, I restore four times as much." ^8

[[people/YHVH|Jesus]] said to him, "Today, salvation has come to this house, because he also is a son of [[people/Abram|Abraham]]. ^9

For the [[people/YHVH|Son of Man]] came to seek and to save that which was lost." ^10

As they heard these things, he went on and told a parable, because he was near Jerusalem, and they supposed that the Kingdom of [[people/YHVH|God]] would be revealed immediately. ^11

He said therefore, "A certain nobleman went into a far country to receive for himself a kingdom, and to return. ^12

He called ten servants of his, and gave them ten mina coins,{10 minas was more than 3 years' wages for an agricultural laborer.} and told them, 'Conduct business until I come.' ^13

But his citizens hated him, and sent an envoy after him, saying, 'We don't want this man to reign over us.' ^14

"It happened when he had come back again, having received the kingdom, that he commanded these servants, to whom he had given the money, to be called to him, that he might know what they had gained by conducting business. ^15

The first came before him, saying, 'Lord, your mina has made ten more minas.' ^16

"He said to him, 'Well done, you good servant!  Because you were found faithful with very little, you shall have authority over ten cities.' ^17

"The second came, saying, 'Your mina, Lord, has made five minas.' ^18

"So he said to him, 'And you are to be over five cities.' ^19

Another came, saying, 'Lord, behold, your mina, which I kept laid away in a handkerchief, ^20

for I feared you, because you are an exacting man. You take up that which you didn't lay down, and reap that which you didn't sow.' ^21

"He said to him, 'Out of your own mouth will I judge you, you wicked servant!  You knew that I am an exacting man, taking up that which I didn't lay down, and reaping that which I didn't sow. ^22

Then why didn't you deposit my money in the bank, and at my coming, I might have earned interest on it?' ^23

He said to those who stood by, 'Take the mina away from him, and give it to him who has the ten minas.' ^24

"They said to him, 'Lord, he has ten minas!' ^25

'For I tell you that to everyone who has, will more be given; but from him who doesn't have, even that which he has will be taken away from him. ^26

But bring those enemies of mine who didn't want me to reign over them here, and kill them before me.'" ^27

Having said these things, he went on ahead, going up to Jerusalem. ^28

It happened, when he drew near to Bethsphage{TR, NU read "Bethpage" instead of "Bethsphage"} and Bethany, at the mountain that is called Olivet, he sent two of his disciples, ^29

saying, "Go your way into the village on the other side, in which, as you enter, you will find a colt tied, whereon no man ever yet sat.  Untie it, and bring it. ^30

If anyone asks you, 'Why are you untying it?' say to him: 'The [[people/YHVH|Lord]] needs it.'" ^31

Those who were sent went away, and found things just as he had told them. ^32

As they were untying the colt, the owners of it said to them, "Why are you untying the colt?" ^33

They said, "The [[people/YHVH|Lord]] needs it." ^34

They brought it to [[people/YHVH|Jesus]].  They threw their cloaks on the colt, and set Jesus on them. ^35

As he went, they spread their cloaks in the way. ^36

As he was now getting near, at the descent of the Mount of Olives, the whole multitude of the disciples began to rejoice and praise [[people/YHVH|God]] with a loud voice for all the mighty works which they had seen, ^37

saying, "Blessed is the King who comes in the name of the Lord!{Psalm 118:26} Peace in heaven, and glory in the highest!" ^38

Some of the Pharisees from the multitude said to him, "[[people/YHVH|Teacher]], rebuke your disciples!" ^39

He answered them, "I tell you that if these were silent, the stones would cry out." ^40

When he drew near, he saw the city and wept over it, ^41

saying, "If you, even you, had known today the things which belong to your peace!  But now, they are hidden from your eyes. ^42

For the days will come on you, when your enemies will throw up a barricade against you, surround you, hem you in on every side, ^43

and will dash you and your children within you to the ground. They will not leave in you one stone on another, because you didn't know the time of your visitation." ^44

He entered into the temple, and began to drive out those who bought and sold in it, ^45

saying to them, "It is written, 'My house is a house of prayer,'{Isaiah 56:7} but you have made it a 'den of robbers'!"{Jeremiah 7:11} ^46

He was teaching daily in the temple, but the chief priests and the scribes and the leading men among the people sought to destroy him. ^47

They couldn't find what they might do, for all the people hung on to every word that he said. ^48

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