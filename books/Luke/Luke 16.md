---
type: chapter
book: Luke 
book_id: 42 
chapter: 16
verses: 31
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
## Chapter 16
He also said to his disciples, "There was a certain rich man who had a manager.  An accusation was made to him that this man was wasting his possessions. ^1

He called him, and said to him, 'What is this that I hear about you? Give an accounting of your management, for you can no longer be manager.' ^2

"The manager said within himself, 'What will I do, seeing that my lord is taking away the management position from me? I don't have strength to dig.  I am ashamed to beg. ^3

I know what I will do, so that when I am removed from management, they may receive me into their houses.' ^4

Calling each one of his lord's debtors to him, he said to the first, 'How much do you owe to my lord?' ^5

He said, 'A hundred batos{100 batos is about 395 litres, 104 U. S. gallons, or 87 imperial gallons.} of oil.' He said to him, 'Take your bill, and sit down quickly and write fifty.' ^6

Then said he to another, 'How much do you owe?'  He said, 'A hundred cors{ 100 cors = about 3,910 litres or 600 bushels. } of wheat.'  He said to him, 'Take your bill, and write eighty.' ^7

"His lord commended the dishonest manager because he had done wisely, for the children of this world are, in their own generation, wiser than the children of the light. ^8

I tell you, make for yourselves friends by means of unrighteous mammon, so that when you fail, they may receive you into the eternal tents. ^9

He who is faithful in a very little is faithful also in much. He who is dishonest in a very little is also dishonest in much. ^10

If therefore you have not been faithful in the unrighteous mammon, who will commit to your trust the true riches? ^11

If you have not been faithful in that which is another's, who will give you that which is your own? ^12

No servant can serve two masters, for either he will hate the one, and love the other; or else he will hold to one, and despise the other.  You aren't able to serve [[people/YHVH|God]] and mammon{"Mammon" refers to riches or a false god of wealth.}." ^13

The Pharisees, who were lovers of money, also heard all these things, and they scoffed at him. ^14

He said to them, "You are those who justify yourselves in the sight of men, but [[people/YHVH|God]] knows your hearts. For that which is exalted among men is an abomination in the sight of God. ^15

The law and the prophets were until [[people/John|John]].  From that time the Good News of the Kingdom of [[people/YHVH|God]] is preached, and everyone is forcing his way into it. ^16

But it is easier for heaven and earth to pass away, than for one tiny stroke of a pen in the law to fall. ^17

Everyone who divorces his wife, and marries another, commits adultery.  He who marries one who is divorced from a husband commits adultery. ^18

"Now there was a certain rich man, and he was clothed in purple and fine linen, living in luxury every day. ^19

A certain beggar, named [[people/Lazarus|Lazarus]], was laid at his gate, full of sores, ^20

and desiring to be fed with the crumbs that fell from the rich man's table.  Yes, even the dogs came and licked his sores. ^21

It happened that the beggar died, and that he was carried away by the angels to [[people/Abram|Abraham]]'s bosom.  The rich man also died, and was buried. ^22

In Hades{or, Hell}, he lifted up his eyes, being in torment, and saw [[people/Abram|Abraham]] far off, and [[people/Lazarus|Lazarus]] at his bosom. ^23

He cried and said, 'Father [[people/Abram|Abraham]], have mercy on me, and send [[people/Lazarus|Lazarus]], that he may dip the tip of his finger in water, and cool my tongue!  For I am in anguish in this flame.' ^24

"But [[people/Abram|Abraham]] said, 'Son, remember that you, in your lifetime, received your good things, and [[people/Lazarus|Lazarus]], in like manner, bad things. But now here he is comforted and you are in anguish. ^25

Besides all this, between us and you there is a great gulf fixed, that those who want to pass from here to you are not able, and that none may cross over from there to us.' ^26

"He said, 'I ask you therefore, father, that you would send him to my father's house; ^27

for I have five brothers, that he may testify to them, so they won't also come into this place of torment.' ^28

"But [[people/Abram|Abraham]] said to him, 'They have [[people/Moses|Moses]] and the prophets. Let them listen to them.' ^29

"He said, 'No, father [[people/Abram|Abraham]], but if one goes to them from the dead, they will repent.' ^30

"He said to him, 'If they don't listen to [[people/Moses|Moses]] and the prophets, neither will they be persuaded if one rises from the dead.'" ^31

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