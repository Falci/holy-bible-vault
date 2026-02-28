---
type: chapter
book: Luke 
book_id: 42 
chapter: 13
verses: 35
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
## Chapter 13
Now there were some present at the same time who told him about the Galileans, whose blood [[people/Pilate|Pilate]] had mixed with their sacrifices. ^1

[[people/YHVH|Jesus]] answered them, "Do you think that these Galileans were worse sinners than all the other Galileans, because they suffered such things? ^2

I tell you, no, but, unless you repent, you will all perish in the same way. ^3

Or those eighteen, on whom the tower in Siloam fell, and killed them; do you think that they were worse offenders than all the men who dwell in Jerusalem? ^4

I tell you, no, but, unless you repent, you will all perish in the same way." ^5

He spoke this parable.  "A certain man had a fig tree planted in his vineyard, and he came seeking fruit on it, and found none. ^6

He said to the vine dresser, 'Behold, these three years I have come looking for fruit on this fig tree, and found none. Cut it down.  Why does it waste the soil?' ^7

He answered, 'Lord, leave it alone this year also, until I dig around it, and fertilize it. ^8

If it bears fruit, fine; but if not, after that, you can cut it down.'" ^9

He was teaching in one of the synagogues on the Sabbath day. ^10

Behold, there was a woman who had a spirit of infirmity eighteen years, and she was bent over, and could in no way straighten herself up. ^11

When [[people/YHVH|Jesus]] saw her, he called her, and said to her, "Woman, you are freed from your infirmity." ^12

He laid his hands on her, and immediately she stood up straight, and glorified [[people/YHVH|God]]. ^13

The ruler of the synagogue, being indignant because [[people/YHVH|Jesus]] had healed on the Sabbath, said to the multitude, "There are six days in which men ought to work.  Therefore come on those days and be healed, and not on the Sabbath day!" ^14

Therefore the [[people/YHVH|Lord]] answered him, "You hypocrites! Doesn't each one of you free his ox or his donkey from the stall on the Sabbath, and lead him away to water? ^15

Ought not this woman, being a daughter of [[people/Abram|Abraham]], whom [[people/Satan|Satan]] had bound eighteen long years, be freed from this bondage on the Sabbath day?" ^16

As he said these things, all his adversaries were disappointed, and all the multitude rejoiced for all the glorious things that were done by him. ^17

He said, "What is the Kingdom of [[people/YHVH|God]] like?  To what shall I compare it? ^18

It is like a grain of mustard seed, which a man took, and put in his own garden.  It grew, and became a large tree, and the birds of the sky lodged in its branches." ^19

Again he said, "To what shall I compare the Kingdom of [[people/YHVH|God]]? ^20

It is like yeast, which a woman took and hid in three measures{literally, three sata.  3 sata is about 39 litres or a bit more than a bushel} of flour, until it was all leavened." ^21

He went on his way through cities and villages, teaching, and traveling on to Jerusalem. ^22

One said to him, "[[people/YHVH|Lord]], are they few who are saved?" He said to them, ^23

"Strive to enter in by the narrow door, for many, I tell you, will seek to enter in, and will not be able. ^24

When once the master of the house has risen up, and has shut the door, and you begin to stand outside, and to knock at the door, saying, '[[people/YHVH|Lord]], Lord, open to us!' then he will answer and tell you, 'I don't know you or where you come from.' ^25

Then you will begin to say, 'We ate and drank in your presence, and you taught in our streets.' ^26

He will say, 'I tell you, I don't know where you come from. Depart from me, all you workers of iniquity.' ^27

There will be weeping and gnashing of teeth, when you see [[people/Abram|Abraham]], [[people/Isaac|Isaac]], [[people/Jacob|Jacob]], and all the prophets, in the Kingdom of [[people/YHVH|God]], and yourselves being thrown outside. ^28

They will come from the east, west, north, and south, and will sit down in the Kingdom of [[people/YHVH|God]]. ^29

Behold, there are some who are last who will be first, and there are some who are first who will be last." ^30

On that same day, some Pharisees came, saying to him, "Get out of here, and go away, for [[people/Herod_2|Herod]] wants to kill you." ^31

He said to them, "Go and tell that fox, 'Behold, I cast out demons and perform cures today and tomorrow, and the third day I complete my mission. ^32

Nevertheless I must go on my way today and tomorrow and the next day, for it can't be that a prophet perish outside of Jerusalem.' ^33

"Jerusalem, Jerusalem, that kills the prophets, and stones those who are sent to her!  How often I wanted to gather your children together, like a hen gathers her own brood under her wings, and you refused! ^34

Behold, your house is left to you desolate.  I tell you, you will not see me, until you say, 'Blessed is he who comes in the name of the Lord!'"{Psalm 118:26} ^35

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