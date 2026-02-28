---
type: chapter
book: John 
book_id: 43 
chapter: 10
verses: 42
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
## Chapter 10
"Most certainly, I tell you, one who doesn't enter by the door into the sheep fold, but climbs up some other way, the same is a thief and a robber. ^1

But one who enters in by the door is the shepherd of the sheep. ^2

The gatekeeper opens the gate for him, and the sheep listen to his voice.  He calls his own sheep by name, and leads them out. ^3

Whenever he brings out his own sheep, he goes before them, and the sheep follow him, for they know his voice. ^4

They will by no means follow a stranger, but will flee from him; for they don't know the voice of strangers." ^5

[[people/YHVH|Jesus]] spoke this parable to them, but they didn't understand what he was telling them. ^6

[[people/YHVH|Jesus]] therefore said to them again, "Most certainly, I tell you, I am the sheep's door. ^7

All who came before me are thieves and robbers, but the sheep didn't listen to them. ^8

I am the door.  If anyone enters in by me, he will be saved, and will go in and go out, and will find pasture. ^9

The thief only comes to steal, kill, and destroy. I came that they may have life, and may have it abundantly. ^10

I am the good shepherd.{Isaiah 40:11; Ezekiel 34:11-12,15,22} The good shepherd lays down his life for the sheep. ^11

He who is a hired hand, and not a shepherd, who doesn't own the sheep, sees the wolf coming, leaves the sheep, and flees. The wolf snatches the sheep, and scatters them. ^12

The hired hand flees because he is a hired hand, and doesn't care for the sheep. ^13

I am the good shepherd.  I know my own, and I'm known by my own; ^14

even as the [[people/YHVH_2|Father]] knows me, and I know the Father. I lay down my life for the sheep. ^15

I have other sheep, which are not of this fold.{Isaiah 56:8} I must bring them also, and they will hear my voice. They will become one flock with one shepherd. ^16

Therefore the [[people/YHVH_2|Father]] loves me, because I lay down my life,{Isaiah 53:7-8} that I may take it again. ^17

No one takes it away from me, but I lay it down by myself. I have power to lay it down, and I have power to take it again. I received this commandment from my [[people/YHVH_2|Father]]." ^18

Therefore a division arose again among the Jews because of these words. ^19

Many of them said, "He has a demon, and is insane! Why do you listen to him?" ^20

Others said, "These are not the sayings of one possessed by a demon. It isn't possible for a demon to open the eyes of the blind, is it?"{Exodus 4:11} ^21

It was the Feast of the Dedication{The "Feast of the Dedication" is the Greek name for "Chanukkah," a celebration of the rededication of the Temple.} at Jerusalem. ^22

It was winter, and [[people/YHVH|Jesus]] was walking in the temple, in [[people/Solomon|Solomon]]'s porch. ^23

The Jews therefore came around him and said to him, "How long will you hold us in suspense?  If you are the [[people/YHVH|Christ]], tell us plainly." ^24

[[people/YHVH|Jesus]] answered them, "I told you, and you don't believe. The works that I do in my [[people/YHVH_2|Father]]'s name, these testify about me. ^25

But you don't believe, because you are not of my sheep, as I told you. ^26

My sheep hear my voice, and I know them, and they follow me. ^27

I give eternal life to them.  They will never perish, and no one will snatch them out of my hand. ^28

My [[people/YHVH_2|Father]], who has given them to me, is greater than all. No one is able to snatch them out of my Father's hand. ^29

I and the [[people/YHVH_2|Father]] are one." ^30

Therefore Jews took up stones again to stone him. ^31

[[people/YHVH|Jesus]] answered them, "I have shown you many good works from my [[people/YHVH_2|Father]].  For which of those works do you stone me?" ^32

The Jews answered him, "We don't stone you for a good work, but for blasphemy:  because you, being a man, make yourself [[people/YHVH|God]]." ^33

[[people/YHVH|Jesus]] answered them, "Isn't it written in your law, 'I said, you are gods?'{Psalm 82:6} ^34

If he called them gods, to whom the word of [[people/YHVH|God]] came (and the Scripture can't be broken), ^35

do you say of him whom the [[people/YHVH_2|Father]] sanctified and sent into the world, 'You blaspheme,' because I said, 'I am the [[people/YHVH|Son of God]]?' ^36

If I don't do the works of my [[people/YHVH_2|Father]], don't believe me. ^37

But if I do them, though you don't believe me, believe the works; that you may know and believe that the [[people/YHVH_2|Father]] is in me, and I in the Father." ^38

They sought again to seize him, and he went out of their hand. ^39

He went away again beyond the Jordan into the place where [[people/John|John]] was baptizing at first, and there he stayed. ^40

Many came to him.  They said, "[[people/John|John]] indeed did no sign, but everything that John said about this man is true." ^41

Many believed in him there. ^42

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