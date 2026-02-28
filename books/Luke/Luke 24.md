---
type: chapter
book: Luke 
book_id: 42 
chapter: 24
verses: 53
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
## Chapter 24
But on the first day of the week, at early dawn, they and some others came to the tomb, bringing the spices which they had prepared. ^1

They found the stone rolled away from the tomb. ^2

They entered in, and didn't find the [[people/YHVH|Lord Jesus]]' body. ^3

It happened, while they were greatly perplexed about this, behold, two men stood by them in dazzling clothing. ^4

Becoming terrified, they bowed their faces down to the earth. They said to them, "Why do you seek the living among the dead? ^5

He isn't here, but is risen.  Remember what he told you when he was still in Galilee, ^6

saying that the [[people/YHVH|Son of Man]] must be delivered up into the hands of sinful men, and be crucified, and the third day rise again?" ^7

They remembered his words, ^8

returned from the tomb, and told all these things to the eleven, and to all the rest. ^9

Now they were [[people/Mary|Mary]] Magdalene, [[people/Joanna|Joanna]], and Mary the mother of [[people/James_3|James]]. The other women with them told these things to the apostles. ^10

These words seemed to them to be nonsense, and they didn't believe them. ^11

But [[people/Simon|Peter]] got up and ran to the tomb.  Stooping and looking in, he saw the strips of linen lying by themselves, and he departed to his home, wondering what had happened. ^12

Behold, two of them were going that very day to a village named Emmaus, which was sixty stadia{60 stadia = about 11 kilometers or about 7 miles.} from Jerusalem. ^13

They talked with each other about all of these things which had happened. ^14

It happened, while they talked and questioned together, that [[people/YHVH|Jesus]] himself came near, and went with them. ^15

But their eyes were kept from recognizing him. ^16

He said to them, "What are you talking about as you walk, and are sad?" ^17

One of them, named [[people/Cleopas|Cleopas]], answered him, "Are you the only stranger in Jerusalem who doesn't know the things which have happened there in these days?" ^18

He said to them, "What things?"  They said to him, "The things concerning [[people/YHVH|Jesus]], the [[people/YHVH|Nazarene]], who was a prophet mighty in deed and word before [[people/YHVH|God]] and all the people; ^19

and how the chief priests and our rulers delivered him up to be condemned to death, and crucified him. ^20

But we were hoping that it was he who would redeem Israel. Yes, and besides all this, it is now the third day since these things happened. ^21

Also, certain women of our company amazed us, having arrived early at the tomb; ^22

and when they didn't find his body, they came saying that they had also seen a vision of angels, who said that he was alive. ^23

Some of us went to the tomb, and found it just like the women had said, but they didn't see him." ^24

He said to them, "Foolish men, and slow of heart to believe in all that the prophets have spoken! ^25

Didn't the [[people/YHVH|Christ]] have to suffer these things and to enter into his glory?" ^26

Beginning from [[people/Moses|Moses]] and from all the prophets, he explained to them in all the Scriptures the things concerning himself. ^27

They drew near to the village, where they were going, and he acted like he would go further. ^28

They urged him, saying, "Stay with us, for it is almost evening, and the day is almost over."  He went in to stay with them. ^29

It happened, that when he had sat down at the table with them, he took the bread and gave thanks.  Breaking it, he gave to them. ^30

Their eyes were opened, and they recognized him, and he vanished out of their sight. ^31

They said one to another, "Weren't our hearts burning within us, while he spoke to us along the way, and while he opened the Scriptures to us?" ^32

They rose up that very hour, returned to Jerusalem, and found the eleven gathered together, and those who were with them, ^33

saying, "The [[people/YHVH|Lord]] is risen indeed, and has appeared to [[people/Simon|Simon]]!" ^34

They related the things that happened along the way, and how he was recognized by them in the breaking of the bread. ^35

As they said these things, Jesus himself stood among them, and said to them, "Peace be to you." ^36

But they were terrified and filled with fear, and supposed that they had seen a spirit. ^37

He said to them, "Why are you troubled?  Why do doubts arise in your hearts? ^38

See my hands and my feet, that it is truly me. Touch me and see, for a spirit doesn't have flesh and bones, as you see that I have." ^39

When he had said this, he showed them his hands and his feet. ^40

While they still didn't believe for joy, and wondered, he said to them, "Do you have anything here to eat?" ^41

They gave him a piece of a broiled fish and some honeycomb. ^42

He took them, and ate in front of them. ^43

He said to them, "This is what I told you, while I was still with you, that all things which are written in the law of [[people/Moses|Moses]], the prophets, and the psalms, concerning me must be fulfilled." ^44

Then he opened their minds, that they might understand the Scriptures. ^45

He said to them, "Thus it is written, and thus it was necessary for the [[people/YHVH|Christ]] to suffer and to rise from the dead the third day, ^46

and that repentance and remission of sins should be preached in his name to all the nations, beginning at Jerusalem. ^47

You are witnesses of these things. ^48

Behold, I send forth the promise of my [[people/YHVH_2|Father]] on you. But wait in the city of Jerusalem until you are clothed with power from on high." ^49

He led them out as far as Bethany, and he lifted up his hands, and blessed them. ^50

It happened, while he blessed them, that he withdrew from them, and was carried up into heaven. ^51

They worshiped him, and returned to Jerusalem with great joy, ^52

and were continually in the temple, praising and blessing [[people/YHVH|God]].  Amen. ^53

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