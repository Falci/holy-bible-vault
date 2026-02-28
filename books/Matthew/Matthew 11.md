---
type: chapter
book: Matthew 
book_id: 40 
chapter: 11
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
## Chapter 11
It happened that when [[people/YHVH|Jesus]] had finished directing his twelve disciples, he departed from there to teach and preach in their cities. ^1

Now when [[people/John|John]] heard in the prison the works of [[people/YHVH|Christ]], he sent two of his disciples ^2

and said to him, "Are you he who comes, or should we look for another?" ^3

[[people/YHVH|Jesus]] answered them, "Go and tell [[people/John|John]] the things which you hear and see: ^4

the blind receive their sight, the lame walk, the lepers are cleansed, the deaf hear,{Isaiah 35:5} the dead are raised up, and the poor have good news preached to them.{Isaiah 61:1-4} ^5

Blessed is he who finds no occasion for stumbling in me." ^6

As these went their way, [[people/YHVH|Jesus]] began to say to the multitudes concerning [[people/John|John]], "What did you go out into the wilderness to see? A reed shaken by the wind? ^7

But what did you go out to see?  A man in soft clothing? Behold, those who wear soft clothing are in king's houses. ^8

But why did you go out?  To see a prophet?  Yes, I tell you, and much more than a prophet. ^9

For this is he, of whom it is written, 'Behold, I send my messenger before your face, who will prepare your way before you.'{Malachi 3:1} ^10

Most certainly I tell you, among those who are born of women there has not arisen anyone greater than John the Baptizer; yet he who is least in the Kingdom of Heaven is greater than he. ^11

From the days of John the Baptizer until now, the Kingdom of Heaven suffers violence, and the violent take it by force.{or, plunder it.} ^12

For all the prophets and the law prophesied until [[people/John|John]]. ^13

If you are willing to receive it, this is [[people/Elijah|Elijah]], who is to come. ^14

He who has ears to hear, let him hear. ^15

"But to what shall I compare this generation?  It is like children sitting in the marketplaces, who call to their companions ^16

and say, 'We played the flute for you, and you didn't dance. We mourned for you, and you didn't lament.' ^17

For [[people/John|John]] came neither eating nor drinking, and they say, 'He has a demon.' ^18

The [[people/YHVH|Son of Man]] came eating and drinking, and they say, 'Behold, a gluttonous man and a drunkard, a friend of tax collectors and sinners!'  But wisdom is justified by her children.{NU reads "actions" instead of "children"}" ^19

Then he began to denounce the cities in which most of his mighty works had been done, because they didn't repent. ^20

"Woe to you, Chorazin!  Woe to you, Bethsaida!  For if the mighty works had been done in Tyre and Sidon which were done in you, they would have repented long ago in sackcloth and ashes. ^21

But I tell you, it will be more tolerable for Tyre and Sidon on the day of judgment than for you. ^22

You, Capernaum, who are exalted to heaven, you will go down to Hades.{or, Hell} For if the mighty works had been done in Sodom which were done in you, it would have remained until this day. ^23

But I tell you that it will be more tolerable for the land of Sodom, on the day of judgment, than for you." ^24

At that time, [[people/YHVH|Jesus]] answered, "I thank you, [[people/YHVH_2|Father]], [[people/YHVH_2|Lord of heaven and earth]], that you hid these things from the wise and understanding, and revealed them to infants. ^25

Yes, [[people/YHVH_2|Father]], for so it was well-pleasing in your sight. ^26

All things have been delivered to me by my [[people/YHVH_2|Father]]. No one knows the [[people/YHVH|Son]], except the Father; neither does anyone know the Father, except the Son, and he to whom the Son desires to reveal him. ^27

"Come to me, all you who labor and are heavily burdened, and I will give you rest. ^28

Take my yoke upon you, and learn from me, for I am gentle and lowly in heart; and you will find rest for your souls. ^29

For my yoke is easy, and my burden is light." ^30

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