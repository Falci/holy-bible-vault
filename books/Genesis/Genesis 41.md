---
type: chapter
book: Genesis 
book_id: 1 
chapter: 41
verses: 57
---
# Genesis 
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
## Chapter 41
It happened at the end of two full years, that [[people/Pharaoh_2|Pharaoh]] dreamed: and behold, he stood by the river. ^1

Behold, there came up out of the river seven cattle, sleek and fat, and they fed in the marsh grass. ^2

Behold, seven other cattle came up after them out of the river, ugly and thin, and stood by the other cattle on the brink of the river. ^3

The ugly and thin cattle ate up the seven sleek and fat cattle. So [[people/Pharaoh_2|Pharaoh]] awoke. ^4

He slept and dreamed a second time:  and behold, seven heads of grain came up on one stalk, healthy and good. ^5

Behold, seven heads of grain, thin and blasted with the east wind, sprung up after them. ^6

The thin heads of grain swallowed up the seven healthy and full ears. [[people/Pharaoh_2|Pharaoh]] awoke, and behold, it was a dream. ^7

It happened in the morning that his spirit was troubled, and he sent and called for all of Egypt's magicians and wise men. [[people/Pharaoh_2|Pharaoh]] told them his dreams, but there was no one who could interpret them to Pharaoh. ^8

Then the chief cupbearer spoke to [[people/Pharaoh_2|Pharaoh]], saying, "I remember my faults today. ^9

[[people/Pharaoh_2|Pharaoh]] was angry with his servants, and put me in custody in the house of the captain of the guard, me and the chief baker. ^10

We dreamed a dream in one night, I and he.  We dreamed each man according to the interpretation of his dream. ^11

There was with us there a young man, a Hebrew, servant to the captain of the guard, and we told him, and he interpreted to us our dreams. To each man according to his dream he interpreted. ^12

It happened, as he interpreted to us, so it was: he restored me to my office, and he hanged him." ^13

Then [[people/Pharaoh_2|Pharaoh]] sent and called [[people/Joseph|Joseph]], and they brought him hastily out of the dungeon.  He shaved himself, changed his clothing, and came in to Pharaoh. ^14

[[people/Pharaoh_2|Pharaoh]] said to [[people/Joseph|Joseph]], "I have dreamed a dream, and there is no one who can interpret it.  I have heard it said of you, that when you hear a dream you can interpret it." ^15

[[people/Joseph|Joseph]] answered [[people/Pharaoh_2|Pharaoh]], saying, "It isn't in me. [[people/YHVH|God]] will give Pharaoh an answer of peace." ^16

[[people/Pharaoh_2|Pharaoh]] spoke to [[people/Joseph|Joseph]], "In my dream, behold, I stood on the brink of the river: ^17

and behold, there came up out of the river seven cattle, fat and sleek.  They fed in the marsh grass, ^18

and behold, seven other cattle came up after them, poor and very ugly and thin, such as I never saw in all the land of Egypt for ugliness. ^19

The thin and ugly cattle ate up the first seven fat cattle, ^20

and when they had eaten them up, it couldn't be known that they had eaten them, but they were still ugly, as at the beginning. So I awoke. ^21

I saw in my dream, and behold, seven heads of grain came up on one stalk, full and good: ^22

and behold, seven heads of grain, withered, thin, and blasted with the east wind, sprung up after them. ^23

The thin heads of grain swallowed up the seven good heads of grain. I told it to the magicians, but there was no one who could explain it to me." ^24

[[people/Joseph|Joseph]] said to [[people/Pharaoh_2|Pharaoh]], "The dream of Pharaoh is one. What [[people/YHVH|God]] is about to do he has declared to Pharaoh. ^25

The seven good cattle are seven years; and the seven good heads of grain are seven years.  The dream is one. ^26

The seven thin and ugly cattle that came up after them are seven years, and also the seven empty heads of grain blasted with the east wind; they will be seven years of famine. ^27

That is the thing which I spoke to [[people/Pharaoh_2|Pharaoh]].  What [[people/YHVH|God]] is about to do he has shown to Pharaoh. ^28

Behold, there come seven years of great plenty throughout all the land of Egypt. ^29

There will arise after them seven years of famine, and all the plenty will be forgotten in the land of Egypt. The famine will consume the land, ^30

and the plenty will not be known in the land by reason of that famine which follows; for it will be very grievous. ^31

The dream was doubled to [[people/Pharaoh_2|Pharaoh]], because the thing is established by [[people/YHVH|God]], and God will shortly bring it to pass. ^32

"Now therefore let [[people/Pharaoh_2|Pharaoh]] look for a discreet and wise man, and set him over the land of Egypt. ^33

Let [[people/Pharaoh_2|Pharaoh]] do this, and let him appoint overseers over the land, and take up the fifth part of the land of Egypt's produce in the seven plenteous years. ^34

Let them gather all the food of these good years that come, and lay up grain under the hand of [[people/Pharaoh_2|Pharaoh]] for food in the cities, and let them keep it. ^35

The food will be for a store to the land against the seven years of famine, which will be in the land of Egypt; that the land not perish through the famine." ^36

The thing was good in the eyes of [[people/Pharaoh_2|Pharaoh]], and in the eyes of all his servants. ^37

[[people/Pharaoh_2|Pharaoh]] said to his servants, "Can we find such a one as this, a man in whom is the Spirit of God?" ^38

[[people/Pharaoh_2|Pharaoh]] said to [[people/Joseph|Joseph]], "Because [[people/YHVH|God]] has shown you all of this, there is none so discreet and wise as you. ^39

You shall be over my house, and according to your word will all my people be ruled.  Only in the throne I will be greater than you." ^40

[[people/Pharaoh_2|Pharaoh]] said to [[people/Joseph|Joseph]], "Behold, I have set you over all the land of Egypt." ^41

[[people/Pharaoh_2|Pharaoh]] took off his signet ring from his hand, and put it on [[people/Joseph|Joseph]]'s hand, and arrayed him in robes of fine linen, and put a gold chain about his neck, ^42

and he made him to ride in the second chariot which he had. They cried before him, "Bow the knee!"  He set him over all the land of Egypt. ^43

[[people/Pharaoh_2|Pharaoh]] said to [[people/Joseph|Joseph]], "I am Pharaoh, and without you shall no man lift up his hand or his foot in all the land of Egypt." ^44

[[people/Pharaoh_2|Pharaoh]] called [[people/Joseph|Joseph]]'s name Zaphenath-Paneah; and he gave him [[people/Asenath|Asenath]], the daughter of [[people/Potiphera|Potiphera]] [[people/Potiphera|priest of On]] as a wife. Joseph went out over the land of Egypt. ^45

[[people/Joseph|Joseph]] was thirty years old when he stood before [[people/Pharaoh_2|Pharaoh]] king of Egypt.  Joseph went out from the presence of Pharaoh, and went throughout all the land of Egypt. ^46

In the seven plenteous years the earth brought forth abundantly. ^47

He gathered up all the food of the seven years which were in the land of Egypt, and laid up the food in the cities: the food of the field, which was round about every city, he laid up in the same. ^48

[[people/Joseph|Joseph]] laid up grain as the sand of the sea, very much, until he stopped counting, for it was without number. ^49

To [[people/Joseph|Joseph]] were born two sons before the year of famine came, whom [[people/Asenath|Asenath]], the daughter of [[people/Potiphera|Potiphera]] [[people/Potiphera|priest of On]], bore to him. ^50

[[people/Joseph|Joseph]] called the name of the firstborn [[people/Manasseh|Manasseh]],{"Manasseh" sounds like the Hebrew for "forget."} "For," he said, "[[people/YHVH|God]] has made me forget all my toil, and all my father's house." ^51

The name of the second, he called [[people/Ephraim|Ephraim]]{"Ephraim" sounds like the Hebrew for "twice fruitful."}: "For [[people/YHVH|God]] has made me fruitful in the land of my affliction." ^52

The seven years of plenty, that were in the land of Egypt, came to an end. ^53

The seven years of famine began to come, just as [[people/Joseph|Joseph]] had said. There was famine in all lands, but in all the land of Egypt there was bread. ^54

When all the land of Egypt was famished, the people cried to [[people/Pharaoh_2|Pharaoh]] for bread, and Pharaoh said to all the Egyptians, "Go to [[people/Joseph|Joseph]]. What he says to you, do." ^55

The famine was over all the surface of the earth. [[people/Joseph|Joseph]] opened all the store houses, and sold to the Egyptians. The famine was severe in the land of Egypt. ^56

All countries came into Egypt, to [[people/Joseph|Joseph]], to buy grain, because the famine was severe in all the earth. ^57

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