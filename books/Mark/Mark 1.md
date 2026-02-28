---
type: chapter
book: Mark 
book_id: 41 
chapter: 1
verses: 45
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
## Chapter 1
The beginning of the Good News of [[people/YHVH|Jesus Christ]], the [[people/YHVH|Son of God]]. ^1

As it is written in the prophets, "Behold, I send my messenger before your face, who will prepare your way before you.{Malachi 3:1} ^2

The voice of one crying in the wilderness, 'Make ready the way of the Lord!  Make his paths straight!'"{Isaiah 40:3} ^3

John came baptizing{or, immersing} in the wilderness and preaching the baptism of repentance for forgiveness of sins. ^4

All the country of Judea and all those of Jerusalem went out to him.  They were baptized by him in the Jordan river, confessing their sins. ^5

[[people/John|John]] was clothed with camel's hair and a leather belt around his waist.  He ate locusts and wild honey. ^6

He preached, saying, "After me comes he who is mightier than I, the thong of whose sandals I am not worthy to stoop down and loosen. ^7

I baptized you in{The Greek word (en) translated here as "in" could also be translated as "with" in some contexts.} water, but he will baptize you in the Holy Spirit." ^8

It happened in those days, that [[people/YHVH|Jesus]] came from Nazareth of Galilee, and was baptized by John in the Jordan. ^9

Immediately coming up from the water, he saw the heavens parting, and the Spirit descending on him like a dove. ^10

A voice came out of the sky, "You are my beloved Son, in whom I am well pleased." ^11

Immediately the Spirit drove him out into the wilderness. ^12

He was there in the wilderness forty days tempted by [[people/Satan|Satan]]. He was with the wild animals; and the angels were serving him. ^13

Now after [[people/John|John]] was taken into custody, [[people/YHVH|Jesus]] came into Galilee, preaching the Good News of the Kingdom of [[people/YHVH|God]], ^14

and saying, "The time is fulfilled, and the Kingdom of [[people/YHVH|God]] is at hand!  Repent, and believe in the Good News." ^15

Passing along by the sea of Galilee, he saw [[people/Simon|Simon]] and [[people/Andrew|Andrew]] the brother of Simon casting a net into the sea, for they were fishermen. ^16

[[people/YHVH|Jesus]] said to them, "Come after me, and I will make you into fishers for men." ^17

Immediately they left their nets, and followed him. ^18

Going on a little further from there, he saw [[people/James|James]] the son of [[people/Zebedee|Zebedee]], and [[people/John_2|John]], his brother, who were also in the boat mending the nets. ^19

Immediately he called them, and they left their father, [[people/Zebedee|Zebedee]], in the boat with the hired servants, and went after him. ^20

They went into Capernaum, and immediately on the Sabbath day he entered into the synagogue and taught. ^21

They were astonished at his teaching, for he taught them as having authority, and not as the scribes. ^22

Immediately there was in their synagogue a man with an unclean spirit, and he cried out, ^23

saying, "Ha!  What do we have to do with you, Jesus, you Nazarene?  Have you come to destroy us?  I know you who you are: the [[people/YHVH|Holy One of God]]!" ^24

[[people/YHVH|Jesus]] rebuked him, saying, "Be quiet, and come out of him!" ^25

The unclean spirit, convulsing him and crying with a loud voice, came out of him. ^26

They were all amazed, so that they questioned among themselves, saying, "What is this?  A new teaching? For with authority he commands even the unclean spirits, and they obey him!" ^27

The report of him went out immediately everywhere into all the region of Galilee and its surrounding area. ^28

Immediately, when they had come out of the synagogue, they came into the house of [[people/Simon|Simon]] and [[people/Andrew|Andrew]], with [[people/James|James]] and [[people/John_2|John]]. ^29

Now [[people/Simon|Simon]]'s wife's mother lay sick with a fever, and immediately they told him about her. ^30

He came and took her by the hand, and raised her up. The fever left her, and she served them. ^31

At evening, when the sun had set, they brought to him all who were sick, and those who were possessed by demons. ^32

All the city was gathered together at the door. ^33

He healed many who were sick with various diseases, and cast out many demons.  He didn't allow the demons to speak, because they knew him. ^34

Early in the morning, while it was still dark, he rose up and went out, and departed into a deserted place, and prayed there. ^35

[[people/Simon|Simon]] and those who were with him followed after him; ^36

and they found him, and told him, "Everyone is looking for you." ^37

He said to them, "Let's go elsewhere into the next towns, that I may preach there also, because I came out for this reason." ^38

He went into their synagogues throughout all Galilee, preaching and casting out demons. ^39

A leper came to him, begging him, kneeling down to him, and saying to him, "If you want to, you can make me clean." ^40

Being moved with compassion, he stretched out his hand, and touched him, and said to him, "I want to.  Be made clean." ^41

When he had said this, immediately the leprosy departed from him, and he was made clean. ^42

He strictly warned him, and immediately sent him out, ^43

and said to him, "See you say nothing to anybody, but go show yourself to the priest, and offer for your cleansing the things which [[people/Moses|Moses]] commanded, for a testimony to them." ^44

But he went out, and began to proclaim it much, and to spread about the matter, so that [[people/YHVH|Jesus]] could no more openly enter into a city, but was outside in desert places: and they came to him from everywhere. ^45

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