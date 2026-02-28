---
type: chapter
book: Matthew 
book_id: 40 
chapter: 14
verses: 36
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
## Chapter 14
At that time, [[people/Herod_2|Herod]] the tetrarch heard the report concerning [[people/YHVH|Jesus]], ^1

and said to his servants, "This is John the Baptizer. He is risen from the dead.  That is why these powers work in him." ^2

For [[people/Herod_2|Herod]] had laid hold of [[people/John|John]], and bound him, and put him in prison for the sake of [[people/Herodias|Herodias]], his brother [[people/Philip_2|Philip]]'s wife. ^3

For [[people/John|John]] said to him, "It is not lawful for you to have her." ^4

When he would have put him to death, he feared the multitude, because they counted him as a prophet. ^5

But when [[people/Herod_2|Herod]]'s birthday came, the daughter of [[people/Herodias|Herodias]] danced among them and pleased Herod. ^6

Whereupon he promised with an oath to give her whatever she should ask. ^7

She, being prompted by her mother, said, "Give me here on a platter the head of John the Baptizer." ^8

The king was grieved, but for the sake of his oaths, and of those who sat at the table with him, he commanded it to be given, ^9

and he sent and beheaded [[people/John|John]] in the prison. ^10

His head was brought on a platter, and given to the young lady: and she brought it to her mother. ^11

His disciples came, and took the body, and buried it; and they went and told [[people/YHVH|Jesus]]. ^12

Now when [[people/YHVH|Jesus]] heard this, he withdrew from there in a boat, to a deserted place apart.  When the multitudes heard it, they followed him on foot from the cities. ^13

Jesus went out, and he saw a great multitude.  He had compassion on them, and healed their sick. ^14

When evening had come, his disciples came to him, saying, "This place is deserted, and the hour is already late. Send the multitudes away, that they may go into the villages, and buy themselves food." ^15

But [[people/YHVH|Jesus]] said to them, "They don't need to go away. You give them something to eat." ^16

They told him, "We only have here five loaves and two fish." ^17

He said, "Bring them here to me." ^18

He commanded the multitudes to sit down on the grass; and he took the five loaves and the two fish, and looking up to heaven, he blessed, broke and gave the loaves to the disciples, and the disciples gave to the multitudes. ^19

They all ate, and were filled.  They took up twelve baskets full of that which remained left over from the broken pieces. ^20

Those who ate were about five thousand men, besides women and children. ^21

Immediately Jesus made the disciples get into the boat, and to go ahead of him to the other side, while he sent the multitudes away. ^22

After he had sent the multitudes away, he went up into the mountain by himself to pray.  When evening had come, he was there alone. ^23

But the boat was now in the middle of the sea, distressed by the waves, for the wind was contrary. ^24

In the fourth watch of the night,{The night was equally divided into four watches, so the fourth watch is approximately 3:00 A. M. to sunrise.} Jesus came to them, walking on the sea. ^25

When the disciples saw him walking on the sea, they were troubled, saying, "It's a ghost!" and they cried out for fear. ^26

But immediately [[people/YHVH|Jesus]] spoke to them, saying "Cheer up! It is I!{or, I AM!} Don't be afraid." ^27

[[people/Simon|Peter]] answered him and said, "[[people/YHVH|Lord]], if it is you, command me to come to you on the waters." ^28

He said, "Come!"  [[people/Simon|Peter]] stepped down from the boat, and walked on the waters to come to [[people/YHVH|Jesus]]. ^29

But when he saw that the wind was strong, he was afraid, and beginning to sink, he cried out, saying, "[[people/YHVH|Lord]], save me!" ^30

Immediately [[people/YHVH|Jesus]] stretched out his hand, took hold of him, and said to him, "You of little faith, why did you doubt?" ^31

When they got up into the boat, the wind ceased. ^32

Those who were in the boat came and worshiped him, saying, "You are truly the [[people/YHVH|Son of God]]!" ^33

When they had crossed over, they came to the land of Gennesaret. ^34

When the people of that place recognized him, they sent into all that surrounding region, and brought to him all who were sick, ^35

and they begged him that they might just touch the fringe{or, tassel} of his garment.  As many as touched it were made whole. ^36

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