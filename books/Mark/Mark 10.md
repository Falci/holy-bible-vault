---
type: chapter
book: Mark 
book_id: 41 
chapter: 10
verses: 52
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
## Chapter 10
He arose from there and came into the borders of Judea and beyond the Jordan.  Multitudes came together to him again. As he usually did, he was again teaching them. ^1

Pharisees came to him testing him, and asked him, "Is it lawful for a man to divorce his wife?" ^2

He answered, "What did [[people/Moses|Moses]] command you?" ^3

They said, "[[people/Moses|Moses]] allowed a certificate of divorce to be written, and to divorce her." ^4

But [[people/YHVH|Jesus]] said to them, "For your hardness of heart, he wrote you this commandment. ^5

But from the beginning of the creation, God made them male and female.{Genesis 1:27} ^6

For this cause a man will leave his father and mother, and will join to his wife, ^7

and the two will become one flesh,{Genesis 2:24} so that they are no longer two, but one flesh. ^8

What therefore [[people/YHVH|God]] has joined together, let no man separate." ^9

In the house, his disciples asked him again about the same matter. ^10

He said to them, "Whoever divorces his wife, and marries another, commits adultery against her. ^11

If a woman herself divorces her husband, and marries another, she commits adultery." ^12

They were bringing to him little children, that he should touch them, but the disciples rebuked those who were bringing them. ^13

But when [[people/YHVH|Jesus]] saw it, he was moved with indignation, and said to them, "Allow the little children to come to me! Don't forbid them, for the Kingdom of [[people/YHVH|God]] belongs to such as these. ^14

Most certainly I tell you, whoever will not receive the Kingdom of [[people/YHVH|God]] like a little child, he will in no way enter into it." ^15

He took them in his arms, and blessed them, laying his hands on them. ^16

As he was going out into the way, one ran to him, knelt before him, and asked him, "Good [[people/YHVH|Teacher]], what shall I do that I may inherit eternal life?" ^17

[[people/YHVH|Jesus]] said to him, "Why do you call me good?  No one is good except one--[[people/YHVH|God]]. ^18

You know the commandments:  'Do not murder,' 'Do not commit adultery,' 'Do not steal,' 'Do not give false testimony,' 'Do not defraud,' 'Honor your father and mother.'"{Exodus 20:12-16; Deuteronomy 5:16-20} ^19

He said to him, "[[people/YHVH|Teacher]], I have observed all these things from my youth." ^20

[[people/YHVH|Jesus]] looking at him loved him, and said to him, "One thing you lack.  Go, sell whatever you have, and give to the poor, and you will have treasure in heaven; and come, follow me, taking up the cross." ^21

But his face fell at that saying, and he went away sorrowful, for he was one who had great possessions. ^22

[[people/YHVH|Jesus]] looked around, and said to his disciples, "How difficult it is for those who have riches to enter into the Kingdom of [[people/YHVH|God]]!" ^23

The disciples were amazed at his words.  But Jesus answered again, "Children, how hard is it for those who trust in riches to enter into the Kingdom of [[people/YHVH|God]]! ^24

It is easier for a camel to go through a needle's eye than for a rich man to enter into the Kingdom of [[people/YHVH|God]]." ^25

They were exceedingly astonished, saying to him, "Then who can be saved?" ^26

[[people/YHVH|Jesus]], looking at them, said, "With men it is impossible, but not with [[people/YHVH|God]], for all things are possible with God." ^27

[[people/Simon|Peter]] began to tell him, "Behold, we have left all, and have followed you." ^28

[[people/YHVH|Jesus]] said, "Most certainly I tell you, there is no one who has left house, or brothers, or sisters, or father, or mother, or wife, or children, or land, for my sake, and for the sake of the Good News, ^29

but he will receive one hundred times more now in this time, houses, brothers, sisters, mothers, children, and land, with persecutions; and in the age to come eternal life. ^30

But many who are first will be last; and the last first." ^31

They were on the way, going up to Jerusalem; and [[people/YHVH|Jesus]] was going in front of them, and they were amazed; and those who followed were afraid.  He again took the twelve, and began to tell them the things that were going to happen to him. ^32

"Behold, we are going up to Jerusalem.  The [[people/YHVH|Son of Man]] will be delivered to the chief priests and the scribes. They will condemn him to death, and will deliver him to the Gentiles. ^33

They will mock him, spit on him, scourge him, and kill him. On the third day he will rise again." ^34

[[people/James|James]] and [[people/John_2|John]], the sons of [[people/Zebedee|Zebedee]], came near to him, saying, "[[people/YHVH|Teacher]], we want you to do for us whatever we will ask." ^35

He said to them, "What do you want me to do for you?" ^36

They said to him, "Grant to us that we may sit, one at your right hand, and one at your left hand, in your glory." ^37

But [[people/YHVH|Jesus]] said to them, "You don't know what you are asking. Are you able to drink the cup that I drink, and to be baptized with the baptism that I am baptized with?" ^38

They said to him, "We are able."  [[people/YHVH|Jesus]] said to them, "You shall indeed drink the cup that I drink, and you shall be baptized with the baptism that I am baptized with; ^39

but to sit at my right hand and at my left hand is not mine to give, but for whom it has been prepared." ^40

When the ten heard it, they began to be indignant towards [[people/James|James]] and [[people/John_2|John]]. ^41

[[people/YHVH|Jesus]] summoned them, and said to them, "You know that they who are recognized as rulers over the nations lord it over them, and their great ones exercise authority over them. ^42

But it shall not be so among you, but whoever wants to become great among you shall be your servant. ^43

Whoever of you wants to become first among you, shall be bondservant of all. ^44

For the [[people/YHVH|Son of Man]] also came not to be served, but to serve, and to give his life as a ransom for many." ^45

They came to Jericho.  As he went out from Jericho, with his disciples and a great multitude, the son of [[people/Timaeus|Timaeus]], [[people/Bartimaeus|Bartimaeus]], a blind beggar, was sitting by the road. ^46

When he heard that it was [[people/YHVH|Jesus]] the [[people/YHVH|Nazarene]], he began to cry out, and say, "Jesus, you son of David, have mercy on me!" ^47

Many rebuked him, that he should be quiet, but he cried out much more, "You son of David, have mercy on me!" ^48

[[people/YHVH|Jesus]] stood still, and said, "Call him."  They called the blind man, saying to him, "Cheer up!  Get up. He is calling you!" ^49

He, casting away his cloak, sprang up, and came to [[people/YHVH|Jesus]]. ^50

Jesus asked him, "What do you want me to do for you?" The blind man said to him, "Rhabboni,{Rhabboni is a transliteration of the Hebrew word for "great teacher."} that I may see again." ^51

[[people/YHVH|Jesus]] said to him, "Go your way.  Your faith has made you well." Immediately he received his sight, and followed Jesus in the way. ^52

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