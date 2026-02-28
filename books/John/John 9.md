---
type: chapter
book: John 
book_id: 43 
chapter: 9
verses: 41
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
## Chapter 9
As he passed by, he saw a man blind from birth. ^1

His disciples asked him, "[[people/YHVH|Rabbi]], who sinned, this man or his parents, that he was born blind?" ^2

[[people/YHVH|Jesus]] answered, "Neither did this man sin, nor his parents; but, that the works of [[people/YHVH|God]] might be revealed in him. ^3

I must work the works of him who sent me, while it is day. The night is coming, when no one can work. ^4

While I am in the world, I am the light of the world." ^5

When he had said this, he spat on the ground, made mud with the saliva, anointed the blind man's eyes with the mud, ^6

and said to him, "Go, wash in the pool of Siloam" (which means "Sent"). So he went away, washed, and came back seeing. ^7

The neighbors therefore, and those who saw that he was blind before, said, "Isn't this he who sat and begged?" ^8

Others were saying, "It is he."  Still others were saying, "He looks like him."  He said, "I am he." ^9

They therefore were asking him, "How were your eyes opened?" ^10

He answered, "A man called [[people/YHVH|Jesus]] made mud, anointed my eyes, and said to me, 'Go to the pool of Siloam, and wash.' So I went away and washed, and I received sight." ^11

Then they asked him, "Where is he?"  He said, "I don't know." ^12

They brought him who had been blind to the Pharisees. ^13

It was a Sabbath when [[people/YHVH|Jesus]] made the mud and opened his eyes. ^14

Again therefore the Pharisees also asked him how he received his sight.  He said to them, "He put mud on my eyes, I washed, and I see." ^15

Some therefore of the Pharisees said, "This man is not from [[people/YHVH|God]], because he doesn't keep the Sabbath." Others said, "How can a man who is a sinner do such signs?" There was division among them. ^16

Therefore they asked the blind man again, "What do you say about him, because he opened your eyes?"  He said, "He is a prophet." ^17

The Jews therefore did not believe concerning him, that he had been blind, and had received his sight, until they called the parents of him who had received his sight, ^18

and asked them, "Is this your son, who you say was born blind? How then does he now see?" ^19

His parents answered them, "We know that this is our son, and that he was born blind; ^20

but how he now sees, we don't know; or who opened his eyes, we don't know.  He is of age.  Ask him. He will speak for himself." ^21

His parents said these things because they feared the Jews; for the Jews had already agreed that if any man would confess him as [[people/YHVH|Christ]], he would be put out of the synagogue. ^22

Therefore his parents said, "He is of age.  Ask him." ^23

So they called the man who was blind a second time, and said to him, "Give glory to [[people/YHVH|God]].  We know that this man is a sinner." ^24

He therefore answered, "I don't know if he is a sinner. One thing I do know:  that though I was blind, now I see." ^25

They said to him again, "What did he do to you? How did he open your eyes?" ^26

He answered them, "I told you already, and you didn't listen. Why do you want to hear it again?  You don't also want to become his disciples, do you?" ^27

They insulted him and said, "You are his disciple, but we are disciples of [[people/Moses|Moses]]. ^28

We know that [[people/YHVH|God]] has spoken to [[people/Moses|Moses]].  But as for this man, we don't know where he comes from." ^29

The man answered them, "How amazing!  You don't know where he comes from, yet he opened my eyes. ^30

We know that [[people/YHVH|God]] doesn't listen to sinners, but if anyone is a worshipper of God, and does his will, he listens to him.{Psalm 66:18, Proverbs 15:29; 28:9} ^31

Since the world began it has never been heard of that anyone opened the eyes of someone born blind. ^32

If this man were not from [[people/YHVH|God]], he could do nothing." ^33

They answered him, "You were altogether born in sins, and do you teach us?"  They threw him out. ^34

[[people/YHVH|Jesus]] heard that they had thrown him out, and finding him, he said, "Do you believe in the Son of God?" ^35

He answered, "Who is he, [[people/YHVH|Lord]], that I may believe in him?" ^36

[[people/YHVH|Jesus]] said to him, "You have both seen him, and it is he who speaks with you." ^37

He said, "[[people/YHVH|Lord]], I believe!" and he worshiped him. ^38

[[people/YHVH|Jesus]] said, "I came into this world for judgment, that those who don't see may see; and that those who see may become blind." ^39

Those of the Pharisees who were with him heard these things, and said to him, "Are we also blind?" ^40

[[people/YHVH|Jesus]] said to them, "If you were blind, you would have no sin; but now you say, 'We see.'  Therefore your sin remains. ^41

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