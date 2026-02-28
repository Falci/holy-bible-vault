---
type: chapter
book: John 
book_id: 43 
chapter: 7
verses: 53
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
## Chapter 7
After these things, [[people/YHVH|Jesus]] was walking in Galilee, for he wouldn't walk in Judea, because the Jews sought to kill him. ^1

Now the feast of the Jews, the Feast of Booths, was at hand. ^2

His brothers therefore said to him, "Depart from here, and go into Judea, that your disciples also may see your works which you do. ^3

For no one does anything in secret, and himself seeks to be known openly.  If you do these things, reveal yourself to the world." ^4

For even his brothers didn't believe in him. ^5

[[people/YHVH|Jesus]] therefore said to them, "My time has not yet come, but your time is always ready. ^6

The world can't hate you, but it hates me, because I testify about it, that its works are evil. ^7

You go up to the feast.  I am not yet going up to this feast, because my time is not yet fulfilled." ^8

Having said these things to them, he stayed in Galilee. ^9

But when his brothers had gone up to the feast, then he also went up, not publicly, but as it were in secret. ^10

The Jews therefore sought him at the feast, and said, "Where is he?" ^11

There was much murmuring among the multitudes concerning him. Some said, "He is a good man."  Others said, "Not so, but he leads the multitude astray." ^12

Yet no one spoke openly of him for fear of the Jews. ^13

But when it was now the midst of the feast, [[people/YHVH|Jesus]] went up into the temple and taught. ^14

The Jews therefore marveled, saying, "How does this man know letters, having never been educated?" ^15

[[people/YHVH|Jesus]] therefore answered them, "My teaching is not mine, but his who sent me. ^16

If anyone desires to do his will, he will know about the teaching, whether it is from [[people/YHVH_2|God]], or if I am speaking from myself. ^17

He who speaks from himself seeks his own glory, but he who seeks the glory of him who sent him is true, and no unrighteousness is in him. ^18

Didn't [[people/Moses|Moses]] give you the law, and yet none of you keeps the law? Why do you seek to kill me?" ^19

The multitude answered, "You have a demon!  Who seeks to kill you?" ^20

[[people/YHVH|Jesus]] answered them, "I did one work, and you all marvel because of it. ^21

[[people/Moses|Moses]] has given you circumcision (not that it is of Moses, but of the fathers), and on the Sabbath you circumcise a boy. ^22

If a boy receives circumcision on the Sabbath, that the law of [[people/Moses|Moses]] may not be broken, are you angry with me, because I made a man every bit whole on the Sabbath? ^23

Don't judge according to appearance, but judge righteous judgment." ^24

Therefore some of them of Jerusalem said, "Isn't this he whom they seek to kill? ^25

Behold, he speaks openly, and they say nothing to him. Can it be that the rulers indeed know that this is truly the [[people/YHVH|Christ]]? ^26

However we know where this man comes from, but when the [[people/YHVH|Christ]] comes, no one will know where he comes from." ^27

[[people/YHVH|Jesus]] therefore cried out in the temple, teaching and saying, "You both know me, and know where I am from.  I have not come of myself, but he who sent me is true, whom you don't know. ^28

I know him, because I am from him, and he sent me." ^29

They sought therefore to take him; but no one laid a hand on him, because his hour had not yet come. ^30

But of the multitude, many believed in him.  They said, "When the [[people/YHVH|Christ]] comes, he won't do more signs than those which this man has done, will he?" ^31

The Pharisees heard the multitude murmuring these things concerning him, and the chief priests and the Pharisees sent officers to arrest him. ^32

Then [[people/YHVH|Jesus]] said, "I will be with you a little while longer, then I go to him who sent me. ^33

You will seek me, and won't find me; and where I am, you can't come." ^34

The Jews therefore said among themselves, "Where will this man go that we won't find him?  Will he go to the Dispersion among the Greeks, and teach the Greeks? ^35

What is this word that he said, 'You will seek me, and won't find me; and where I am, you can't come'?" ^36

Now on the last and greatest day of the feast, [[people/YHVH|Jesus]] stood and cried out, "If anyone is thirsty, let him come to me and drink! ^37

He who believes in me, as the Scripture has said, from within him will flow rivers of living water." ^38

But he said this about the Spirit, which those believing in him were to receive.  For the Holy Spirit was not yet given, because [[people/YHVH|Jesus]] wasn't yet glorified. ^39

Many of the multitude therefore, when they heard these words, said, "This is truly the prophet." ^40

Others said, "This is the [[people/YHVH|Christ]]."  But some said, "What, does the Christ come out of Galilee? ^41

Hasn't the Scripture said that the [[people/YHVH|Christ]] comes of the seed of [[people/David|David]],{2 Samuel 7:12} and from Bethlehem,{Micah 5:2} the village where David was?" ^42

So there arose a division in the multitude because of him. ^43

Some of them would have arrested him, but no one laid hands on him. ^44

The officers therefore came to the chief priests and Pharisees, and they said to them, "Why didn't you bring him?" ^45

The officers answered, "No man ever spoke like this man!" ^46

The Pharisees therefore answered them, "You aren't also led astray, are you? ^47

Have any of the rulers believed in him, or of the Pharisees? ^48

But this multitude that doesn't know the law is accursed." ^49

[[people/Nicodemus|Nicodemus]] (he who came to him by night, being one of them) said to them, ^50

"Does our law judge a man, unless it first hears from him personally and knows what he does?" ^51

They answered him, "Are you also from Galilee?  Search, and see that no prophet has arisen out of Galilee.{See Isaiah 9:1 and Matthew 4:13-16.}" ^52

Everyone went to his own house, ^53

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