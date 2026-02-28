---
type: chapter
book: Luke 
book_id: 42 
chapter: 17
verses: 37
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
## Chapter 17
He said to the disciples, "It is impossible that no occasions of stumbling should come, but woe to him through whom they come! ^1

It would be better for him if a millstone were hung around his neck, and he were thrown into the sea, rather than that he should cause one of these little ones to stumble. ^2

Be careful.  If your brother sins against you, rebuke him. If he repents, forgive him. ^3

If he sins against you seven times in the day, and seven times returns, saying, 'I repent,' you shall forgive him." ^4

The apostles said to the [[people/YHVH|Lord]], "Increase our faith." ^5

The [[people/YHVH|Lord]] said, "If you had faith like a grain of mustard seed, you would tell this sycamore tree, 'Be uprooted, and be planted in the sea,' and it would obey you. ^6

But who is there among you, having a servant plowing or keeping sheep, that will say, when he comes in from the field, 'Come immediately and sit down at the table,' ^7

and will not rather tell him, 'Prepare my supper, clothe yourself properly, and serve me, while I eat and drink. Afterward you shall eat and drink'? ^8

Does he thank that servant because he did the things that were commanded?  I think not. ^9

Even so you also, when you have done all the things that are commanded you, say, 'We are unworthy servants. We have done our duty.'" ^10

It happened as he was on his way to Jerusalem, that he was passing along the borders of Samaria and Galilee. ^11

As he entered into a certain village, ten men who were lepers met him, who stood at a distance. ^12

They lifted up their voices, saying, "[[people/YHVH|Jesus]], [[people/YHVH|Master]], have mercy on us!" ^13

When he saw them, he said to them, "Go and show yourselves to the priests."  It happened that as they went, they were cleansed. ^14

One of them, when he saw that he was healed, turned back, glorifying [[people/YHVH|God]] with a loud voice. ^15

He fell on his face at Jesus' feet, giving him thanks; and he was a Samaritan. ^16

[[people/YHVH|Jesus]] answered, "Weren't the ten cleansed?  But where are the nine? ^17

Were there none found who returned to give glory to [[people/YHVH|God]], except this stranger?" ^18

Then he said to him, "Get up, and go your way.  Your faith has healed you." ^19

Being asked by the Pharisees when the Kingdom of [[people/YHVH|God]] would come, he answered them, "The Kingdom of God doesn't come with observation; ^20

neither will they say, 'Look, here!' or, 'Look, there!' for behold, the Kingdom of [[people/YHVH|God]] is within you." ^21

He said to the disciples, "The days will come, when you will desire to see one of the days of the [[people/YHVH|Son of Man]], and you will not see it. ^22

They will tell you, 'Look, here!' or 'Look, there!' Don't go away, nor follow after them, ^23

for as the lightning, when it flashes out of the one part under the sky, shines to the other part under the sky; so will the [[people/YHVH|Son of Man]] be in his day. ^24

But first, he must suffer many things and be rejected by this generation. ^25

As it happened in the days of [[people/Noah|Noah]], even so will it be also in the days of the [[people/YHVH|Son of Man]]. ^26

They ate, they drank, they married, they were given in marriage, until the day that [[people/Noah|Noah]] entered into the ark, and the flood came, and destroyed them all. ^27

Likewise, even as it happened in the days of [[people/Lot|Lot]]:  they ate, they drank, they bought, they sold, they planted, they built; ^28

but in the day that [[people/Lot|Lot]] went out from Sodom, it rained fire and sulfur from the sky, and destroyed them all. ^29

It will be the same way in the day that the [[people/YHVH|Son of Man]] is revealed. ^30

In that day, he who will be on the housetop, and his goods in the house, let him not go down to take them away. Let him who is in the field likewise not turn back. ^31

Remember [[people/Lot|Lot]]'s wife! ^32

Whoever seeks to save his life loses it, but whoever loses his life preserves it. ^33

I tell you, in that night there will be two people in one bed. The one will be taken, and the other will be left. ^34

There will be two grinding grain together.  One will be taken, and the other will be left." ^35

{Some Greek manuscripts add:  "Two will be in the field: the one taken, and the other left."} ^36

They answering, asked him, "Where, [[people/YHVH|Lord]]?"  He said to them, "Where the body is, there will the vultures also be gathered together." ^37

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