---
type: chapter
book: Matthew 
book_id: 40 
chapter: 10
verses: 42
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
## Chapter 10
He called to himself his twelve disciples, and gave them authority over unclean spirits, to cast them out, and to heal every disease and every sickness. ^1

Now the names of the twelve apostles are these. The first, [[people/Simon|Simon]], who is called [[people/Simon|Peter]]; [[people/Andrew|Andrew]], his brother; [[people/James|James]] the son of [[people/Zebedee|Zebedee]]; [[people/John_2|John]], his brother; ^2

[[people/Philip|Philip]]; [[people/Bartholomew|Bartholomew]]; [[people/Thomas|Thomas]]; [[people/Matthew|Matthew]] the tax collector; [[people/James_2|James]] the son of [[people/Alphaeus|Alphaeus]]; Lebbaeus, whose surname was{NU omits "Lebbaeus, whose surname was"} [[people/Thaddaeus|Thaddaeus]]; ^3

Simon the Canaanite; and [[people/Judas|Judas Iscariot]], who also betrayed him. ^4

[[people/YHVH|Jesus]] sent these twelve out, and charged them, saying, "Don't go among the Gentiles, and don't enter into any city of the Samaritans. ^5

Rather, go to the lost sheep of the house of [[people/Jacob|Israel]]. ^6

As you go, preach, saying, 'The Kingdom of Heaven is at hand!' ^7

Heal the sick, cleanse the lepers{TR adds ", raise the dead"}, and cast out demons.  Freely you received, so freely give. ^8

Don't take any gold, nor silver, nor brass in your money belts. ^9

Take no bag for your journey, neither two coats, nor shoes, nor staff:  for the laborer is worthy of his food. ^10

Into whatever city or village you enter, find out who in it is worthy; and stay there until you go on. ^11

As you enter into the household, greet it. ^12

If the household is worthy, let your peace come on it, but if it isn't worthy, let your peace return to you. ^13

Whoever doesn't receive you, nor hear your words, as you go out of that house or that city, shake off the dust from your feet. ^14

Most certainly I tell you, it will be more tolerable for the land of Sodom and Gomorrah in the day of judgment than for that city. ^15

"Behold, I send you out as sheep in the midst of wolves. Therefore be wise as serpents, and harmless as doves. ^16

But beware of men:  for they will deliver you up to councils, and in their synagogues they will scourge you. ^17

Yes, and you will be brought before governors and kings for my sake, for a testimony to them and to the nations. ^18

But when they deliver you up, don't be anxious how or what you will say, for it will be given you in that hour what you will say. ^19

For it is not you who speak, but the Spirit of your [[people/YHVH_2|Father]] who speaks in you. ^20

"Brother will deliver up brother to death, and the father his child. Children will rise up against parents, and cause them to be put to death. ^21

You will be hated by all men for my name's sake, but he who endures to the end will be saved. ^22

But when they persecute you in this city, flee into the next, for most certainly I tell you, you will not have gone through the cities of Israel, until the [[people/YHVH|Son of Man]] has come. ^23

"A disciple is not above his teacher, nor a servant above his lord. ^24

It is enough for the disciple that he be like his teacher, and the servant like his lord.  If they have called the master of the house Beelzebul, how much more those of his household! ^25

Therefore don't be afraid of them, for there is nothing covered that will not be revealed; and hidden that will not be known. ^26

What I tell you in the darkness, speak in the light; and what you hear whispered in the ear, proclaim on the housetops. ^27

Don't be afraid of those who kill the body, but are not able to kill the soul.  Rather, fear him who is able to destroy both soul and body in Gehenna.{or, Hell.} ^28

"Aren't two sparrows sold for an assarion coin{An assarion is a small coin worth one tenth of a drachma or a sixteenth of a denarius (approximately the wages of one half hour of agricultural labor).}? Not one of them falls on the ground apart from your [[people/YHVH_2|Father]]'s will, ^29

but the very hairs of your head are all numbered. ^30

Therefore don't be afraid.  You are of more value than many sparrows. ^31

Everyone therefore who confesses me before men, him I will also confess before my Father who is in heaven. ^32

But whoever denies me before men, him I will also deny before my Father who is in heaven. ^33

"Don't think that I came to send peace on the earth. I didn't come to send peace, but a sword. ^34

For I came to set a man at odds against his father, and a daughter against her mother, and a daughter-in-law against her mother-in-law. ^35

A man's foes will be those of his own household.{Micah 7:6} ^36

He who loves father or mother more than me is not worthy of me; and he who loves son or daughter more than me isn't worthy of me. ^37

He who doesn't take his cross and follow after me, isn't worthy of me. ^38

He who seeks his life will lose it; and he who loses his life for my sake will find it. ^39

He who receives you receives me, and he who receives me receives him who sent me. ^40

He who receives a prophet in the name of a prophet will receive a prophet's reward:  and he who receives a righteous man in the name of a righteous man will receive a righteous man's reward. ^41

Whoever gives one of these little ones just a cup of cold water to drink in the name of a disciple, most certainly I tell you he will in no way lose his reward." ^42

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