---
type: chapter
book: Luke 
book_id: 42 
chapter: 1
verses: 80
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
## Chapter 1
Since many have undertaken to set in order a narrative concerning those matters which have been fulfilled among us, ^1

even as those who from the beginning were eyewitnesses and servants of the word delivered them to us, ^2

it seemed good to me also, having traced the course of all things accurately from the first, to write to you in order, most excellent [[people/Theophilus|Theophilus]]; ^3

that you might know the certainty concerning the things in which you were instructed. ^4

There was in the days of [[people/Herod|Herod]], the king of Judea, a certain priest named [[people/Zacharias|Zacharias]], of the priestly division of [[people/Abijah_5|Abijah]]. He had a wife of the daughters of [[people/Aaron|Aaron]], and her name was [[people/Elizabeth|Elizabeth]]. ^5

They were both righteous before [[people/YHVH|God]], walking blamelessly in all the commandments and ordinances of the [[people/YHVH|Lord]]. ^6

But they had no child, because [[people/Elizabeth|Elizabeth]] was barren, and they both were well advanced in years. ^7

Now it happened, while he executed the priest's office before [[people/YHVH|God]] in the order of his division, ^8

according to the custom of the priest's office, his lot was to enter into the temple of the [[people/YHVH|Lord]] and burn incense. ^9

The whole multitude of the people were praying outside at the hour of incense. ^10

An angel of the [[people/YHVH|Lord]] appeared to him, standing on the right side of the altar of incense. ^11

[[people/Zacharias|Zacharias]] was troubled when he saw him, and fear fell upon him. ^12

But the angel said to him, "Don't be afraid, [[people/Zacharias|Zacharias]], because your request has been heard, and your wife, [[people/Elizabeth|Elizabeth]], will bear you a son, and you shall call his name [[people/John|John]]. ^13

You will have joy and gladness; and many will rejoice at his birth. ^14

For he will be great in the sight of the [[people/YHVH|Lord]], and he will drink no wine nor strong drink.  He will be filled with the Holy Spirit, even from his mother's womb. ^15

He will turn many of the children of Israel to the Lord, their God. ^16

He will go before him in the spirit and power of [[people/Elijah|Elijah]], 'to turn the hearts of the fathers to the children,' and the disobedient to the wisdom of the just; to make ready a people prepared for the [[people/YHVH|Lord]]." ^17

[[people/Zacharias|Zacharias]] said to the angel, "How can I be sure of this? For I am an old man, and my wife is well advanced in years." ^18

The angel answered him, "I am [[people/Gabriel|Gabriel]], who stands in the presence of [[people/YHVH|God]].  I was sent to speak to you, and to bring you this good news. ^19

Behold, you will be silent and not able to speak, until the day that these things will happen, because you didn't believe my words, which will be fulfilled in their proper time." ^20

The people were waiting for [[people/Zacharias|Zacharias]], and they marveled that he delayed in the temple. ^21

When he came out, he could not speak to them, and they perceived that he had seen a vision in the temple. He continued making signs to them, and remained mute. ^22

It happened, when the days of his service were fulfilled, he departed to his house. ^23

After these days [[people/Elizabeth|Elizabeth]], his wife, conceived, and she hid herself five months, saying, ^24

"Thus has the [[people/YHVH|Lord]] done to me in the days in which he looked at me, to take away my reproach among men." ^25

Now in the sixth month, the angel [[people/Gabriel|Gabriel]] was sent from [[people/YHVH|God]] to a city of Galilee, named Nazareth, ^26

to a virgin pledged to be married to a man whose name was [[people/Joseph_6|Joseph]], of the house of [[people/David|David]].  The virgin's name was [[people/Mary|Mary]]. ^27

Having come in, the angel said to her, "Rejoice, you highly favored one!  The [[people/YHVH|Lord]] is with you.  Blessed are you among women!" ^28

But when she saw him, she was greatly troubled at the saying, and considered what kind of salutation this might be. ^29

The angel said to her, "Don't be afraid, [[people/Mary|Mary]], for you have found favor with [[people/YHVH|God]]. ^30

Behold, you will conceive in your womb, and bring forth a son, and will call his name '[[people/YHVH|Jesus]].' ^31

He will be great, and will be called the [[people/YHVH|Son of the Most High]]. The Lord God will give him the throne of his father, [[people/David|David]], ^32

and he will reign over the house of [[people/Jacob|Jacob]] forever. There will be no end to his Kingdom." ^33

[[people/Mary|Mary]] said to the angel, "How can this be, seeing I am a virgin?" ^34

The angel answered her, "The Holy Spirit will come on you, and the power of [[people/YHVH|the Most High]] will overshadow you. Therefore also the holy one who is born from you will be called the [[people/YHVH|Son of God]]. ^35

Behold, [[people/Elizabeth|Elizabeth]], your relative, also has conceived a son in her old age; and this is the sixth month with her who was called barren. ^36

For everything spoken by [[people/YHVH|God]] is possible." ^37

[[people/Mary|Mary]] said, "Behold, the handmaid of the [[people/YHVH|Lord]]; be it to me according to your word."  The angel departed from her. ^38

[[people/Mary|Mary]] arose in those days and went into the hill country with haste, into a city of Judah, ^39

and entered into the house of [[people/Zacharias|Zacharias]] and greeted [[people/Elizabeth|Elizabeth]]. ^40

It happened, when [[people/Elizabeth|Elizabeth]] heard [[people/Mary|Mary]]'s greeting, that the baby leaped in her womb, and Elizabeth was filled with the Holy Spirit. ^41

She called out with a loud voice, and said, "Blessed are you among women, and blessed is the fruit of your womb! ^42

Why am I so favored, that the mother of my [[people/YHVH|Lord]] should come to me? ^43

For behold, when the voice of your greeting came into my ears, the baby leaped in my womb for joy! ^44

Blessed is she who believed, for there will be a fulfillment of the things which have been spoken to her from the [[people/YHVH|Lord]]!" ^45

[[people/Mary|Mary]] said, "My soul magnifies the [[people/YHVH|Lord]]. ^46

My spirit has rejoiced in [[people/YHVH|God]] my [[people/YHVH|Savior]], ^47

for he has looked at the humble state of his handmaid. For behold, from now on, all generations will call me blessed. ^48

For he who is mighty has done great things for me. Holy is his name. ^49

His mercy is for generations of generations on those who fear him. ^50

He has shown strength with his arm.  He has scattered the proud in the imagination of their heart. ^51

He has put down princes from their thrones.  And has exalted the lowly. ^52

He has filled the hungry with good things.  He has sent the rich away empty. ^53

He has given help to [[people/Jacob|Israel]], his servant, that he might remember mercy, ^54

As he spoke to our fathers, to [[people/Abram|Abraham]] and his seed forever." ^55

[[people/Mary|Mary]] stayed with her about three months, and then returned to her house. ^56

Now the time that [[people/Elizabeth|Elizabeth]] should give birth was fulfilled, and she brought forth a son. ^57

Her neighbors and her relatives heard that the [[people/YHVH|Lord]] had magnified his mercy towards her, and they rejoiced with her. ^58

It happened on the eighth day, that they came to circumcise the child; and they would have called him [[people/Zacharias|Zacharias]], after the name of the father. ^59

His mother answered, "Not so; but he will be called [[people/John|John]]." ^60

They said to her, "There is no one among your relatives who is called by this name." ^61

They made signs to his father, what he would have him called. ^62

He asked for a writing tablet, and wrote, "His name is [[people/John|John]]." They all marveled. ^63

His mouth was opened immediately, and his tongue freed, and he spoke, blessing [[people/YHVH|God]]. ^64

Fear came on all who lived around them, and all these sayings were talked about throughout all the hill country of Judea. ^65

All who heard them laid them up in their heart, saying, "What then will this child be?"  The hand of the [[people/YHVH|Lord]] was with him. ^66

His father, [[people/Zacharias|Zacharias]], was filled with the Holy Spirit, and prophesied, saying, ^67

"Blessed be the Lord, the God of Israel, for he has visited and worked redemption for his people; ^68

and has raised up a horn of salvation for us in the house of his servant [[people/David|David]] ^69

(as he spoke by the mouth of his holy prophets who have been from of old), ^70

salvation from our enemies, and from the hand of all who hate us; ^71

to show mercy towards our fathers, to remember his holy covenant, ^72

the oath which he spoke to Abraham, our father, ^73

to grant to us that we, being delivered out of the hand of our enemies, should serve him without fear, ^74

In holiness and righteousness before him all the days of our life. ^75

And you, child, will be called a prophet of the Most High, for you will go before the face of the Lord to make ready his ways, ^76

to give knowledge of salvation to his people by the remission of their sins, ^77

because of the tender mercy of our [[people/YHVH|God]], whereby the dawn from on high will visit us, ^78

to shine on those who sit in darkness and the shadow of death; to guide our feet into the way of peace." ^79

The child was growing, and becoming strong in spirit, and was in the desert until the day of his public appearance to Israel. ^80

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