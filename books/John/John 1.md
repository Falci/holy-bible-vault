---
type: chapter
book: John 
book_id: 43 
chapter: 1
verses: 51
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
## Chapter 1
In the beginning was the Word, and the Word was with [[people/YHVH|God]], and the Word was God. ^1

The same was in the beginning with [[people/YHVH|God]]. ^2

All things were made through him.  Without him was not anything made that has been made. ^3

In him was life, and the life was the light of men. ^4

The light shines in the darkness, and the darkness hasn't overcome{The word translated "overcome" (katelaben) can also be translated "comprehended." It refers to getting a grip on an enemy to defeat him.} it. ^5

There came a man, sent from [[people/YHVH|God]], whose name was [[people/John|John]]. ^6

The same came as a witness, that he might testify about the light, that all might believe through him. ^7

He was not the light, but was sent that he might testify about the light. ^8

The true light that enlightens everyone was coming into the world. ^9

He was in the world, and the world was made through him, and the world didn't recognize him. ^10

He came to his own, and those who were his own didn't receive him. ^11

But as many as received him, to them he gave the right to become [[people/YHVH|God]]'s children, to those who believe in his name: ^12

who were born not of blood, nor of the will of the flesh, nor of the will of man, but of [[people/YHVH|God]]. ^13

[[people/YHVH|The Word]] became flesh, and lived among us.  We saw his glory, such glory as of the one and only Son of the [[people/YHVH_2|Father]], full of grace and truth. ^14

[[people/John|John]] testified about him.  He cried out, saying, "This was he of whom I said, 'He who comes after me has surpassed me, for he was before me.'" ^15

From his fullness we all received grace upon grace. ^16

For the law was given through [[people/Moses|Moses]].  Grace and truth came through [[people/YHVH|Jesus Christ]]. ^17

No one has seen [[people/YHVH|God]] at any time.  The one and only Son,{NU reads "[[people/YHVH_2|God]]"} who is in the bosom of the [[people/YHVH_2|Father]], he has declared him. ^18

This is [[people/John|John]]'s testimony, when the Jews sent priests and Levites from Jerusalem to ask him, "Who are you?" ^19

He confessed, and didn't deny, but he confessed, "I am not the [[people/YHVH|Christ]]." ^20

They asked him, "What then?  Are you [[people/Elijah|Elijah]]?"  He said, "I am not." "Are you the Prophet?"  He answered, "No." ^21

They said therefore to him, "Who are you? Give us an answer to take back to those who sent us. What do you say about yourself?" ^22

He said, "I am the voice of one crying in the wilderness, 'Make straight the way of the Lord,'{[[people/Isaiah|Isaiah]] 40:3} as Isaiah the prophet said." ^23

The ones who had been sent were from the Pharisees. ^24

They asked him, "Why then do you baptize, if you are not the [[people/YHVH|Christ]], nor [[people/Elijah|Elijah]], nor the Prophet?" ^25

[[people/John|John]] answered them, "I baptize in water, but among you stands one whom you don't know. ^26

He is the one who comes after me, who is preferred before me, whose sandal strap I'm not worthy to loosen." ^27

These things were done in Bethany beyond the Jordan, where [[people/John|John]] was baptizing. ^28

The next day, he saw [[people/YHVH|Jesus]] coming to him, and said, "Behold, the Lamb of God, who takes away the sin of the world! ^29

This is he of whom I said, 'After me comes a man who is preferred before me, for he was before me.' ^30

I didn't know him, but for this reason I came baptizing in water: that he would be revealed to Israel." ^31

[[people/John|John]] testified, saying, "I have seen the Spirit descending like a dove out of heaven, and it remained on him. ^32

I didn't recognize him, but he who sent me to baptize in water, he said to me, 'On whomever you will see the Spirit descending, and remaining on him, the same is he who baptizes in the Holy Spirit.' ^33

I have seen, and have testified that this is the [[people/YHVH|Son of God]]." ^34

Again, the next day, [[people/John|John]] was standing with two of his disciples, ^35

and he looked at [[people/YHVH|Jesus]] as he walked, and said, "Behold, the Lamb of God!" ^36

The two disciples heard him speak, and they followed [[people/YHVH|Jesus]]. ^37

[[people/YHVH|Jesus]] turned, and saw them following, and said to them, "What are you looking for?"  They said to him, "[[people/YHVH|Rabbi]]" (which is to say, being interpreted, [[people/YHVH|Teacher]]), "where are you staying?" ^38

He said to them, "Come, and see."  They came and saw where he was staying, and they stayed with him that day. It was about the tenth hour.{4:00 PM.} ^39

One of the two who heard [[people/John|John]], and followed him, was [[people/Andrew|Andrew]], [[people/Simon|Simon Peter]]'s brother. ^40

He first found his own brother, [[people/Simon|Simon]], and said to him, "We have found the Messiah!" (which is, being interpreted, [[people/YHVH|Christ]]{"Messiah" (Hebrew) and "Christ" (Greek) both mean "Anointed One".}). ^41

He brought him to [[people/YHVH|Jesus]].  Jesus looked at him, and said, "You are [[people/Simon|Simon]] the son of Jonah.  You shall be called [[people/Simon|Cephas]]" (which is by interpretation, [[people/Simon|Peter]]). ^42

On the next day, he was determined to go out into Galilee, and he found [[people/Philip|Philip]].  [[people/YHVH|Jesus]] said to him, "Follow me." ^43

Now [[people/Philip|Philip]] was from Bethsaida, of the city of [[people/Andrew|Andrew]] and [[people/Simon|Peter]]. ^44

[[people/Philip|Philip]] found [[people/Bartholomew|Nathanael]], and said to him, "We have found him, of whom [[people/Moses|Moses]] in the law, and the prophets, wrote: [[people/YHVH|Jesus of Nazareth]], the son of [[people/Joseph_6|Joseph]]." ^45

[[people/Bartholomew|Nathanael]] said to him, "Can any good thing come out of Nazareth?"  [[people/Philip|Philip]] said to him, "Come and see." ^46

[[people/YHVH|Jesus]] saw [[people/Bartholomew|Nathanael]] coming to him, and said about him, "Behold, an Israelite indeed, in whom is no deceit!" ^47

[[people/Bartholomew|Nathanael]] said to him, "How do you know me?"  [[people/YHVH|Jesus]] answered him, "Before [[people/Philip|Philip]] called you, when you were under the fig tree, I saw you." ^48

[[people/Bartholomew|Nathanael]] answered him, "[[people/YHVH|Rabbi]], you are the [[people/YHVH|Son of God]]!  You are [[people/YHVH|King of Israel]]!" ^49

[[people/YHVH|Jesus]] answered him, "Because I told you, 'I saw you underneath the fig tree,' do you believe?  You will see greater things than these!" ^50

He said to him, "Most certainly, I tell you, hereafter you will see heaven opened, and the angels of [[people/YHVH|God]] ascending and descending on the [[people/YHVH|Son of Man]]." ^51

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