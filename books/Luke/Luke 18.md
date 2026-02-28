---
type: chapter
book: Luke 
book_id: 42 
chapter: 18
verses: 43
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
## Chapter 18
He also spoke a parable to them that they must always pray, and not give up, ^1

saying, "There was a judge in a certain city who didn't fear [[people/YHVH|God]], and didn't respect man. ^2

A widow was in that city, and she often came to him, saying, 'Defend me from my adversary!' ^3

He wouldn't for a while, but afterward he said to himself, 'Though I neither fear [[people/YHVH|God]], nor respect man, ^4

yet because this widow bothers me, I will defend her, or else she will wear me out by her continual coming.'" ^5

The [[people/YHVH|Lord]] said, "Listen to what the unrighteous judge says. ^6

Won't [[people/YHVH|God]] avenge his chosen ones, who are crying out to him day and night, and yet he exercises patience with them? ^7

I tell you that he will avenge them quickly.  Nevertheless, when the [[people/YHVH|Son of Man]] comes, will he find faith on the earth?" ^8

He spoke also this parable to certain people who were convinced of their own righteousness, and who despised all others. ^9

"Two men went up into the temple to pray; one was a Pharisee, and the other was a tax collector. ^10

The Pharisee stood and prayed to himself like this: '[[people/YHVH|God]], I thank you, that I am not like the rest of men, extortioners, unrighteous, adulterers, or even like this tax collector. ^11

I fast twice a week.  I give tithes of all that I get.' ^12

But the tax collector, standing far away, wouldn't even lift up his eyes to heaven, but beat his breast, saying, '[[people/YHVH|God]], be merciful to me, a sinner!' ^13

I tell you, this man went down to his house justified rather than the other; for everyone who exalts himself will be humbled, but he who humbles himself will be exalted." ^14

They were also bringing their babies to him, that he might touch them.  But when the disciples saw it, they rebuked them. ^15

[[people/YHVH|Jesus]] summoned them, saying, "Allow the little children to come to me, and don't hinder them, for the Kingdom of [[people/YHVH|God]] belongs to such as these. ^16

Most certainly, I tell you, whoever doesn't receive the Kingdom of [[people/YHVH|God]] like a little child, he will in no way enter into it." ^17

A certain ruler asked him, saying, "Good [[people/YHVH|Teacher]], what shall I do to inherit eternal life?" ^18

[[people/YHVH|Jesus]] asked him, "Why do you call me good?  No one is good, except one--[[people/YHVH|God]]. ^19

You know the commandments:  'Don't commit adultery,' 'Don't murder,' 'Don't steal,' 'Don't give false testimony,' 'Honor your father and your mother.'"{Exodus 20:12-16; Deuteronomy 5:16-20} ^20

He said, "I have observed all these things from my youth up." ^21

When [[people/YHVH|Jesus]] heard these things, he said to him, "You still lack one thing.  Sell all that you have, and distribute it to the poor. You will have treasure in heaven.  Come, follow me." ^22

But when he heard these things, he became very sad, for he was very rich. ^23

[[people/YHVH|Jesus]], seeing that he became very sad, said, "How hard it is for those who have riches to enter into the Kingdom of [[people/YHVH|God]]! ^24

For it is easier for a camel to enter in through a needle's eye, than for a rich man to enter into the Kingdom of [[people/YHVH|God]]." ^25

Those who heard it said, "Then who can be saved?" ^26

But he said, "The things which are impossible with men are possible with [[people/YHVH|God]]." ^27

[[people/Simon|Peter]] said, "Look, we have left everything, and followed you." ^28

He said to them, "Most certainly I tell you, there is no one who has left house, or wife, or brothers, or parents, or children, for the Kingdom of [[people/YHVH|God]]'s sake, ^29

who will not receive many times more in this time, and in the world to come, eternal life." ^30

He took the twelve aside, and said to them, "Behold, we are going up to Jerusalem, and all the things that are written through the prophets concerning the [[people/YHVH|Son of Man]] will be completed. ^31

For he will be delivered up to the Gentiles, will be mocked, treated shamefully, and spit on. ^32

They will scourge and kill him.  On the third day, he will rise again." ^33

They understood none of these things.  This saying was hidden from them, and they didn't understand the things that were said. ^34

It happened, as he came near Jericho, a certain blind man sat by the road, begging. ^35

Hearing a multitude going by, he asked what this meant. ^36

They told him that [[people/YHVH|Jesus of Nazareth]] was passing by. ^37

He cried out, "[[people/YHVH|Jesus]], you son of David, have mercy on me!" ^38

Those who led the way rebuked him, that he should be quiet; but he cried out all the more, "You son of David, have mercy on me!" ^39

Standing still, [[people/YHVH|Jesus]] commanded him to be brought to him. When he had come near, he asked him, ^40

"What do you want me to do?"  He said, "[[people/YHVH|Lord]], that I may see again." ^41

[[people/YHVH|Jesus]] said to him, "Receive your sight.  Your faith has healed you." ^42

Immediately he received his sight, and followed him, glorifying [[people/YHVH|God]]. All the people, when they saw it, praised God. ^43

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