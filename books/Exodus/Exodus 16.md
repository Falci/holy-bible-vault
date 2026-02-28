---
type: chapter
book: Exodus 
book_id: 2 
chapter: 16
verses: 36
---
# Exodus 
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
They took their journey from Elim, and all the congregation of the children of [[people/Jacob|Israel]] came to the wilderness of Sin, which is between Elim and Sinai, on the fifteenth day of the second month after their departing out of the land of Egypt. ^1

The whole congregation of the children of [[people/Jacob|Israel]] murmured against [[people/Moses|Moses]] and against [[people/Aaron|Aaron]] in the wilderness; ^2

and the children of [[people/Jacob|Israel]] said to them, "We wish that we had died by the hand of Yahweh in the land of Egypt, when we sat by the meat pots, when we ate our fill of bread, for you have brought us out into this wilderness, to kill this whole assembly with hunger." ^3

Then said Yahweh to [[people/Moses|Moses]], "Behold, I will rain bread from the sky for you, and the people shall go out and gather a day's portion every day, that I may test them, whether they will walk in my law, or not. ^4

It shall come to pass on the sixth day, that they shall prepare that which they bring in, and it shall be twice as much as they gather daily." ^5

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] said to all the children of [[people/Jacob|Israel]], "At evening, then you shall know that Yahweh has brought you out from the land of Egypt; ^6

and in the morning, then you shall see the glory of Yahweh; because he hears your murmurings against Yahweh. Who are we, that you murmur against us?" ^7

[[people/Moses|Moses]] said, "Now Yahweh shall give you meat to eat in the evening, and in the morning bread to satisfy you; because Yahweh hears your murmurings which you murmur against him.  And who are we? Your murmurings are not against us, but against Yahweh." ^8

[[people/Moses|Moses]] said to [[people/Aaron|Aaron]], "Tell all the congregation of the children of [[people/Jacob|Israel]], 'Come near before Yahweh, for he has heard your murmurings.'" ^9

It happened, as [[people/Aaron|Aaron]] spoke to the whole congregation of the children of [[people/Jacob|Israel]], that they looked toward the wilderness, and behold, the glory of Yahweh appeared in the cloud. ^10

Yahweh spoke to [[people/Moses|Moses]], saying, ^11

"I have heard the murmurings of the children of [[people/Jacob|Israel]]. Speak to them, saying, 'At evening you shall eat meat, and in the morning you shall be filled with bread: and you shall know that I am Yahweh your God.'" ^12

It happened at evening that quail came up and covered the camp; and in the morning the dew lay around the camp. ^13

When the dew that lay had gone, behold, on the surface of the wilderness was a small round thing, small as the frost on the ground. ^14

When the children of [[people/Jacob|Israel]] saw it, they said one to another, "What is it?"  For they didn't know what it was. [[people/Moses|Moses]] said to them, "It is the bread which Yahweh has given you to eat." ^15

This is the thing which Yahweh has commanded: "Gather of it everyone according to his eating; an omer a head, according to the number of your persons, shall you take it, every man for those who are in his tent." ^16

The children of [[people/Jacob|Israel]] did so, and gathered some more, some less. ^17

When they measured it with an omer, he who gathered much had nothing over, and he who gathered little had no lack. They gathered every man according to his eating. ^18

[[people/Moses|Moses]] said to them, "Let no one leave of it until the morning." ^19

Notwithstanding they didn't listen to [[people/Moses|Moses]], but some of them left of it until the morning, and it bred worms, and became foul: and Moses was angry with them. ^20

They gathered it morning by morning, everyone according to his eating.  When the sun grew hot, it melted. ^21

It happened that on the sixth day they gathered twice as much bread, two omers for each one, and all the rulers of the congregation came and told [[people/Moses|Moses]]. ^22

He said to them, "This is that which Yahweh has spoken, 'Tomorrow is a solemn rest, a holy Sabbath to Yahweh. Bake that which you want to bake, and boil that which you want to boil; and all that remains over lay up for yourselves to be kept until the morning.'" ^23

They laid it up until the morning, as [[people/Moses|Moses]] asked, and it didn't become foul, neither was there any worm in it. ^24

[[people/Moses|Moses]] said, "Eat that today, for today is a Sabbath to Yahweh. Today you shall not find it in the field. ^25

Six days you shall gather it, but on the seventh day is the Sabbath. In it there shall be none." ^26

It happened on the seventh day, that some of the people went out to gather, and they found none. ^27

Yahweh said to [[people/Moses|Moses]], "How long do you refuse to keep my commandments and my laws? ^28

Behold, because Yahweh has given you the Sabbath, therefore he gives you on the sixth day the bread of two days. Everyone stay in his place.  Let no one go out of his place on the seventh day." ^29

So the people rested on the seventh day. ^30

The house of [[people/Jacob|Israel]] called the name of it Manna,{"Manna" means "What is it?"} and it was like coriander seed, white; and its taste was like wafers with honey. ^31

[[people/Moses|Moses]] said, "This is the thing which Yahweh has commanded, 'Let an omer-full of it be kept throughout your generations, that they may see the bread with which I fed you in the wilderness, when I brought you forth from the land of Egypt.'" ^32

[[people/Moses|Moses]] said to [[people/Aaron|Aaron]], "Take a pot, and put an omer-full of manna in it, and lay it up before Yahweh, to be kept throughout your generations." ^33

As Yahweh commanded [[people/Moses|Moses]], so [[people/Aaron|Aaron]] laid it up before the Testimony, to be kept. ^34

The children of [[people/Jacob|Israel]] ate the manna forty years, until they came to an inhabited land.  They ate the manna until they came to the borders of the land of Canaan. ^35

Now an omer is the tenth part of an ephah. ^36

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