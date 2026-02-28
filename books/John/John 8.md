---
type: chapter
book: John 
book_id: 43 
chapter: 8
verses: 59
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
## Chapter 8
but [[people/YHVH|Jesus]] went to the Mount of Olives. ^1

Now very early in the morning, he came again into the temple, and all the people came to him.  He sat down, and taught them. ^2

The scribes and the Pharisees brought a woman taken in adultery. Having set her in the midst, ^3

they told him, "[[people/YHVH|Teacher]], we found this woman in adultery, in the very act. ^4

Now in our law, [[people/Moses|Moses]] commanded us to stone such.{Leviticus 20:10; Deuteronomy 22:22} What then do you say about her?" ^5

They said this testing him, that they might have something to accuse him of.  But [[people/YHVH|Jesus]] stooped down, and wrote on the ground with his finger. ^6

But when they continued asking him, he looked up and said to them, "He who is without sin among you, let him throw the first stone at her." ^7

Again he stooped down, and with his finger wrote on the ground. ^8

They, when they heard it, being convicted by their conscience, went out one by one, beginning from the oldest, even to the last. Jesus was left alone with the woman where she was, in the middle. ^9

[[people/YHVH|Jesus]], standing up, saw her and said, "Woman, where are your accusers?  Did no one condemn you?" ^10

She said, "No one, [[people/YHVH|Lord]]."  [[people/YHVH|Jesus]] said, "Neither do I condemn you. Go your way.  From now on, sin no more." ^11

Again, therefore, [[people/YHVH|Jesus]] spoke to them, saying, "I am the light of the world.{Isaiah 60:1} He who follows me will not walk in the darkness, but will have the light of life." ^12

The Pharisees therefore said to him, "You testify about yourself. Your testimony is not valid." ^13

[[people/YHVH|Jesus]] answered them, "Even if I testify about myself, my testimony is true, for I know where I came from, and where I am going; but you don't know where I came from, or where I am going. ^14

You judge according to the flesh.  I judge no one. ^15

Even if I do judge, my judgment is true, for I am not alone, but I am with the [[people/YHVH_2|Father]] who sent me. ^16

It's also written in your law that the testimony of two people is valid.{Deuteronomy 17:6; 19:15} ^17

I am one who testifies about myself, and the [[people/YHVH_2|Father]] who sent me testifies about me." ^18

They said therefore to him, "Where is your [[people/YHVH_2|Father]]?"  [[people/YHVH|Jesus]] answered, "You know neither me, nor my Father.  If you knew me, you would know my Father also." ^19

Jesus spoke these words in the treasury, as he taught in the temple. Yet no one arrested him, because his hour had not yet come. ^20

Jesus said therefore again to them, "I am going away, and you will seek me, and you will die in your sins. Where I go, you can't come." ^21

The Jews therefore said, "Will he kill himself, that he says, 'Where I am going, you can't come?'" ^22

He said to them, "You are from beneath.  I am from above. You are of this world.  I am not of this world. ^23

I said therefore to you that you will die in your sins; for unless you believe that I AM he, you will die in your sins." ^24

They said therefore to him, "Who are you?"  [[people/YHVH|Jesus]] said to them, "Just what I have been saying to you from the beginning. ^25

I have many things to speak and to judge concerning you. However he who sent me is true; and the things which I heard from him, these I say to the world." ^26

They didn't understand that he spoke to them about the [[people/YHVH_2|Father]]. ^27

[[people/YHVH|Jesus]] therefore said to them, "When you have lifted up the [[people/YHVH|Son of Man]], then you will know that I am he, and I do nothing of myself, but as my [[people/YHVH_2|Father]] taught me, I say these things. ^28

He who sent me is with me.  The Father hasn't left me alone, for I always do the things that are pleasing to him." ^29

As he spoke these things, many believed in him. ^30

[[people/YHVH|Jesus]] therefore said to those Jews who had believed him, "If you remain in my word, then you are truly my disciples. ^31

You will know the truth, and the truth will make you free."{Psalm 119:45} ^32

They answered him, "We are [[people/Abram|Abraham]]'s seed, and have never been in bondage to anyone.  How do you say, 'You will be made free?'" ^33

[[people/YHVH|Jesus]] answered them, "Most certainly I tell you, everyone who commits sin is the bondservant of sin. ^34

A bondservant doesn't live in the house forever. A son remains forever. ^35

If therefore the [[people/YHVH|Son]] makes you free, you will be free indeed. ^36

I know that you are [[people/Abram|Abraham]]'s seed, yet you seek to kill me, because my word finds no place in you. ^37

I say the things which I have seen with my [[people/YHVH_2|Father]]; and you also do the things which you have seen with your father." ^38

They answered him, "Our father is [[people/Abram|Abraham]]."  [[people/YHVH|Jesus]] said to them, "If you were Abraham's children, you would do the works of Abraham. ^39

But now you seek to kill me, a man who has told you the truth, which I heard from [[people/YHVH_2|God]].  [[people/Abram|Abraham]] didn't do this. ^40

You do the works of your father."  They said to him, "We were not born of sexual immorality.  We have one [[people/YHVH|Father]], [[people/YHVH|God]]." ^41

Therefore Jesus said to them, "If [[people/YHVH|God]] were your father, you would love me, for I came out and have come from [[people/YHVH_2|God]]. For I haven't come of myself, but he sent me. ^42

Why don't you understand my speech?  Because you can't hear my word. ^43

You are of your father, [[people/Satan|the devil]], and you want to do the desires of your father.  He was a murderer from the beginning, and doesn't stand in the truth, because there is no truth in him. When he speaks a lie, he speaks on his own; for he is a liar, and the father of it. ^44

But because I tell the truth, you don't believe me. ^45

Which of you convicts me of sin?  If I tell the truth, why do you not believe me? ^46

He who is of [[people/YHVH|God]] hears the words of God.  For this cause you don't hear, because you are not of God." ^47

Then the Jews answered him, "Don't we say well that you are a Samaritan, and have a demon?" ^48

[[people/YHVH|Jesus]] answered, "I don't have a demon, but I honor my [[people/YHVH_2|Father]], and you dishonor me. ^49

But I don't seek my own glory.  There is one who seeks and judges. ^50

Most certainly, I tell you, if a person keeps my word, he will never see death." ^51

Then the Jews said to him, "Now we know that you have a demon. [[people/Abram|Abraham]] died, and the prophets; and you say, 'If a man keeps my word, he will never taste of death.' ^52

Are you greater than our father, [[people/Abram|Abraham]], who died? The prophets died.  Who do you make yourself out to be?" ^53

Jesus answered, "If I glorify myself, my glory is nothing. It is my [[people/YHVH_2|Father]] who glorifies me, of whom you say that he is our [[people/YHVH_2|God]]. ^54

You have not known him, but I know him.  If I said, 'I don't know him,' I would be like you, a liar.  But I know him, and keep his word. ^55

Your father [[people/Abram|Abraham]] rejoiced to see my day.  He saw it, and was glad." ^56

The Jews therefore said to him, "You are not yet fifty years old, and have you seen [[people/Abram|Abraham]]?" ^57

[[people/YHVH|Jesus]] said to them, "Most certainly, I tell you, before [[people/Abram|Abraham]] came into existence, [[people/YHVH|I AM]]." ^58

Therefore they took up stones to throw at him, but [[people/YHVH|Jesus]] was hidden, and went out of the temple, having gone through the midst of them, and so passed by. ^59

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