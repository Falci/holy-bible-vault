---
type: chapter
book: John 
book_id: 43 
chapter: 3
verses: 36
---
# John 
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
## Chapter 3
Now there was a man of the Pharisees named [[people/Nicodemus|Nicodemus]], a ruler of the Jews. ^1

The same came to him by night, and said to him, "[[people/YHVH|Rabbi]], we know that you are a teacher come from [[people/YHVH|God]], for no one can do these signs that you do, unless God is with him." ^2

[[people/YHVH|Jesus]] answered him, "Most certainly, I tell you, unless one is born anew,{The word translated "anew" here and in John 3:7 (anothen) also means "again" and "from above".} he can't see the Kingdom of [[people/YHVH|God]]." ^3

[[people/Nicodemus|Nicodemus]] said to him, "How can a man be born when he is old? Can he enter a second time into his mother's womb, and be born?" ^4

[[people/YHVH|Jesus]] answered, "Most certainly I tell you, unless one is born of water and spirit, he can't enter into the Kingdom of [[people/YHVH|God]]! ^5

That which is born of the flesh is flesh.  That which is born of the Spirit is spirit. ^6

Don't marvel that I said to you, 'You must be born anew.' ^7

The wind{The same Greek word (pneuma) means wind, breath, and spirit.} blows where it wants to, and you hear its sound, but don't know where it comes from and where it is going. So is everyone who is born of the Spirit." ^8

[[people/Nicodemus|Nicodemus]] answered him, "How can these things be?" ^9

[[people/YHVH|Jesus]] answered him, "Are you the teacher of Israel, and don't understand these things? ^10

Most certainly I tell you, we speak that which we know, and testify of that which we have seen, and you don't receive our witness. ^11

If I told you earthly things and you don't believe, how will you believe if I tell you heavenly things? ^12

No one has ascended into heaven, but he who descended out of heaven, the [[people/YHVH|Son of Man]], who is in heaven. ^13

As [[people/Moses|Moses]] lifted up the serpent in the wilderness, even so must the [[people/YHVH|Son of Man]] be lifted up, ^14

that whoever believes in him should not perish, but have eternal life. ^15

For [[people/YHVH_2|God]] so loved the world, that he gave his one and only [[people/YHVH|Son]], that whoever believes in him should not perish, but have eternal life. ^16

For [[people/YHVH_2|God]] didn't send his [[people/YHVH|Son]] into the world to judge the world, but that the world should be saved through him. ^17

He who believes in him is not judged.  He who doesn't believe has been judged already, because he has not believed in the name of the one and only [[people/YHVH|Son of God]]. ^18

This is the judgment, that the light has come into the world, and men loved the darkness rather than the light; for their works were evil. ^19

For everyone who does evil hates the light, and doesn't come to the light, lest his works would be exposed. ^20

But he who does the truth comes to the light, that his works may be revealed, that they have been done in [[people/YHVH|God]]." ^21

After these things, [[people/YHVH|Jesus]] came with his disciples into the land of Judea.  He stayed there with them, and baptized. ^22

[[people/John|John]] also was baptizing in Enon near Salim, because there was much water there.  They came, and were baptized. ^23

For [[people/John|John]] was not yet thrown into prison. ^24

There arose therefore a questioning on the part of [[people/John|John]]'s disciples with some Jews about purification. ^25

They came to [[people/John|John]], and said to him, "Rabbi, he who was with you beyond the Jordan, to whom you have testified, behold, the same baptizes, and everyone is coming to him." ^26

[[people/John|John]] answered, "A man can receive nothing, unless it has been given him from heaven. ^27

You yourselves testify that I said, 'I am not the [[people/YHVH|Christ]],' but, 'I have been sent before him.' ^28

He who has the bride is the bridegroom; but the friend of the bridegroom, who stands and hears him, rejoices greatly because of the bridegroom's voice.  This, my joy, therefore is made full. ^29

He must increase, but I must decrease. ^30

He who comes from above is above all.  He who is from the Earth belongs to the Earth, and speaks of the Earth. He who comes from heaven is above all. ^31

What he has seen and heard, of that he testifies; and no one receives his witness. ^32

He who has received his witness has set his seal to this, that [[people/YHVH|God]] is true. ^33

For he whom [[people/YHVH_2|God]] has sent speaks the words of God; for God gives the Spirit without measure. ^34

The [[people/YHVH_2|Father]] loves the [[people/YHVH|Son]], and has given all things into his hand. ^35

One who believes in the [[people/YHVH|Son]] has eternal life, but one who disobeys{The same word can be translated "disobeys" or "disbelieves" in this context.} the Son won't see life, but the wrath of [[people/YHVH|God]] remains on him." ^36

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