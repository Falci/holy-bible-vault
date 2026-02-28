---
type: chapter
book: Mark 
book_id: 41 
chapter: 6
verses: 56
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
## Chapter 6
He went out from there.  He came into his own country, and his disciples followed him. ^1

When the Sabbath had come, he began to teach in the synagogue, and many hearing him were astonished, saying, "Where did this man get these things?" and, "What is the wisdom that is given to this man, that such mighty works come about by his hands? ^2

Isn't this the carpenter, the son of [[people/Mary|Mary]], and brother of [[people/James_3|James]], [[people/Joseph_7|Joses]], Judah, and [[people/Simon_3|Simon]]?  Aren't his sisters here with us?" They were offended at him. ^3

[[people/YHVH|Jesus]] said to them, "A prophet is not without honor, except in his own country, and among his own relatives, and in his own house." ^4

He could do no mighty work there, except that he laid his hands on a few sick people, and healed them. ^5

He marveled because of their unbelief.  He went around the villages teaching. ^6

He called to himself the twelve, and began to send them out two by two; and he gave them authority over the unclean spirits. ^7

He charged them that they should take nothing for their journey, except a staff only:  no bread, no wallet, no money in their purse, ^8

but to wear sandals, and not put on two tunics. ^9

He said to them, "Wherever you enter into a house, stay there until you depart from there. ^10

Whoever will not receive you nor hear you, as you depart from there, shake off the dust that is under your feet for a testimony against them.  Assuredly, I tell you, it will be more tolerable for Sodom and Gomorrah in the day of judgment than for that city!" ^11

They went out and preached that people should repent. ^12

They cast out many demons, and anointed many with oil who were sick, and healed them. ^13

[[people/Herod_2|King Herod]] heard this, for his name had become known, and he said, "John the Baptizer has risen from the dead, and therefore these powers are at work in him." ^14

But others said, "It is [[people/Elijah|Elijah]]."  Others said, "It is the Prophet, or like one of the prophets." ^15

But [[people/Herod_2|Herod]], when he heard this, said, "This is [[people/John|John]], whom I beheaded. He has risen from the dead." ^16

For [[people/Herod_2|Herod]] himself had sent out and arrested [[people/John|John]], and bound him in prison for the sake of [[people/Herodias|Herodias]], his brother [[people/Philip_2|Philip]]'s wife, for he had married her. ^17

For [[people/John|John]] said to [[people/Herod_2|Herod]], "It is not lawful for you to have your brother's wife." ^18

[[people/Herodias|Herodias]] set herself against him, and desired to kill him, but she couldn't, ^19

for [[people/Herod_2|Herod]] feared [[people/John|John]], knowing that he was a righteous and holy man, and kept him safe.  When he heard him, he did many things, and he heard him gladly. ^20

Then a convenient day came, that [[people/Herod_2|Herod]] on his birthday made a supper for his nobles, the high officers, and the chief men of Galilee. ^21

When the daughter of [[people/Herodias|Herodias]] herself came in and danced, she pleased [[people/Herod_2|Herod]] and those sitting with him. The king said to the young lady, "Ask me whatever you want, and I will give it to you." ^22

He swore to her, "Whatever you shall ask of me, I will give you, up to half of my kingdom." ^23

She went out, and said to her mother, "What shall I ask?" She said, "The head of John the Baptizer." ^24

She came in immediately with haste to the king, and asked, "I want you to give me right now the head of John the Baptizer on a platter." ^25

The king was exceedingly sorry, but for the sake of his oaths, and of his dinner guests, he didn't wish to refuse her. ^26

Immediately the king sent out a soldier of his guard, and commanded to bring John's head, and he went and beheaded him in the prison, ^27

and brought his head on a platter, and gave it to the young lady; and the young lady gave it to her mother. ^28

When his disciples heard this, they came and took up his corpse, and laid it in a tomb. ^29

The apostles gathered themselves together to [[people/YHVH|Jesus]], and they told him all things, whatever they had done, and whatever they had taught. ^30

He said to them, "You come apart into a deserted place, and rest awhile."  For there were many coming and going, and they had no leisure so much as to eat. ^31

They went away in the boat to a deserted place by themselves. ^32

They{TR reads "The multitudes" instead of "They"} saw them going, and many recognized him and ran there on foot from all the cities. They arrived before them and came together to him. ^33

[[people/YHVH|Jesus]] came out, saw a great multitude, and he had compassion on them, because they were like sheep without a shepherd, and he began to teach them many things. ^34

When it was late in the day, his disciples came to him, and said, "This place is deserted, and it is late in the day. ^35

Send them away, that they may go into the surrounding country and villages, and buy themselves bread, for they have nothing to eat." ^36

But he answered them, "You give them something to eat." They asked him, "Shall we go and buy two hundred denarii{200 denarii was about 7 or 8 months wages for an agricultural laborer.} worth of bread, and give them something to eat?" ^37

He said to them, "How many loaves do you have?  Go see." When they knew, they said, "Five, and two fish." ^38

He commanded them that everyone should sit down in groups on the green grass. ^39

They sat down in ranks, by hundreds and by fifties. ^40

He took the five loaves and the two fish, and looking up to heaven, he blessed and broke the loaves, and he gave to his disciples to set before them, and he divided the two fish among them all. ^41

They all ate, and were filled. ^42

They took up twelve baskets full of broken pieces and also of the fish. ^43

Those who ate the loaves were{TR adds "about"} five thousand men. ^44

Immediately he made his disciples get into the boat, and to go ahead to the other side, to Bethsaida, while he himself sent the multitude away. ^45

After he had taken leave of them, he went up the mountain to pray. ^46

When evening had come, the boat was in the midst of the sea, and he was alone on the land. ^47

Seeing them distressed in rowing, for the wind was contrary to them, about the fourth watch of the night he came to them, walking on the sea, and he would have passed by them, ^48

but they, when they saw him walking on the sea, supposed that it was a ghost, and cried out; ^49

for they all saw him, and were troubled.  But he immediately spoke with them, and said to them, "Cheer up! It is I!{or, "I AM!"} Don't be afraid." ^50

He got into the boat with them; and the wind ceased, and they were very amazed among themselves, and marveled; ^51

for they hadn't understood about the loaves, but their hearts were hardened. ^52

When they had crossed over, they came to land at Gennesaret, and moored to the shore. ^53

When they had come out of the boat, immediately the people recognized him, ^54

and ran around that whole region, and began to bring those who were sick, on their mats, to where they heard he was. ^55

Wherever he entered, into villages, or into cities, or into the country, they laid the sick in the marketplaces, and begged him that they might touch just the fringe{or, tassel} of his garment; and as many as touched him were made well. ^56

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