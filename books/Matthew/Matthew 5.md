---
type: chapter
book: Matthew 
book_id: 40 
chapter: 5
verses: 48
---
# Matthew 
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
## Chapter 5
Seeing the multitudes, he went up onto the mountain. When he had sat down, his disciples came to him. ^1

He opened his mouth and taught them, saying, ^2

"Blessed are the poor in spirit, for theirs is the Kingdom of Heaven.{Isaiah 57:15; 66:2} ^3

Blessed are those who mourn, for they shall be comforted.{Isaiah 61:2; 66:10,13} ^4

Blessed are the gentle, for they shall inherit the earth.{or, land. Psalm 37:11} ^5

Blessed are those who hunger and thirst after righteousness, for they shall be filled. ^6

Blessed are the merciful, for they shall obtain mercy. ^7

Blessed are the pure in heart, for they shall see [[people/YHVH|God]]. ^8

Blessed are the peacemakers, for they shall be called children of [[people/YHVH|God]]. ^9

Blessed are those who have been persecuted for righteousness' sake, for theirs is the Kingdom of Heaven. ^10

"Blessed are you when people reproach you, persecute you, and say all kinds of evil against you falsely, for my sake. ^11

Rejoice, and be exceedingly glad, for great is your reward in heaven. For that is how they persecuted the prophets who were before you. ^12

"You are the salt of the earth, but if the salt has lost its flavor, with what will it be salted?  It is then good for nothing, but to be cast out and trodden under the feet of men. ^13

You are the light of the world.  A city located on a hill can't be hidden. ^14

Neither do you light a lamp, and put it under a measuring basket, but on a stand; and it shines to all who are in the house. ^15

Even so, let your light shine before men; that they may see your good works, and glorify your Father who is in heaven. ^16

"Don't think that I came to destroy the law or the prophets. I didn't come to destroy, but to fulfill. ^17

For most certainly, I tell you, until heaven and earth pass away, not even one smallest letter{literally, iota} or one tiny pen stroke{or, serif} shall in any way pass away from the law, until all things are accomplished. ^18

Whoever, therefore, shall break one of these least commandments, and teach others to do so, shall be called least in the Kingdom of Heaven; but whoever shall do and teach them shall be called great in the Kingdom of Heaven. ^19

For I tell you that unless your righteousness exceeds that of the scribes and Pharisees, there is no way you will enter into the Kingdom of Heaven. ^20

"You have heard that it was said to the ancient ones, 'You shall not murder;'{Exodus 20:13} and 'Whoever shall murder shall be in danger of the judgment.' ^21

But I tell you, that everyone who is angry with his brother without a cause{NU omits "without a cause".} shall be in danger of the judgment; and whoever shall say to his brother, 'Raca{"Raca" is an Aramaic insult, related to the word for "empty" and conveying the idea of empty-headedness.}!' shall be in danger of the council; and whoever shall say, 'You fool!' shall be in danger of the fire of Gehenna.{or, Hell} ^22

"If therefore you are offering your gift at the altar, and there remember that your brother has anything against you, ^23

leave your gift there before the altar, and go your way. First be reconciled to your brother, and then come and offer your gift. ^24

Agree with your adversary quickly, while you are with him in the way; lest perhaps the prosecutor deliver you to the judge, and the judge deliver you to the officer, and you be cast into prison. ^25

Most certainly I tell you, you shall by no means get out of there, until you have paid the last penny.{literally, kodrantes. A kodrantes was a small copper coin worth about 2 lepta (widow's mites)--not enough to buy very much of anything.} ^26

"You have heard that it was said, {TR adds "to the ancients,"} 'You shall not commit adultery;'{Exodus 20:14} ^27

but I tell you that everyone who gazes at a woman to lust after her has committed adultery with her already in his heart. ^28

If your right eye causes you to stumble, pluck it out and throw it away from you.  For it is more profitable for you that one of your members should perish, than for your whole body to be cast into Gehenna.{or, Hell} ^29

If your right hand causes you to stumble, cut it off, and throw it away from you.  For it is more profitable for you that one of your members should perish, than for your whole body to be cast into Gehenna.{or, Hell} ^30

"It was also said, 'Whoever shall put away his wife, let him give her a writing of divorce,'{Deuteronomy 24:1} ^31

but I tell you that whoever puts away his wife, except for the cause of sexual immorality, makes her an adulteress; and whoever marries her when she is put away commits adultery. ^32

"Again you have heard that it was said to them of old time, 'You shall not make false vows, but shall perform to the [[people/YHVH|Lord]] your vows,' ^33

but I tell you, don't swear at all:  neither by heaven, for it is the throne of [[people/YHVH|God]]; ^34

nor by the earth, for it is the footstool of his feet; nor by Jerusalem, for it is the city of the great King. ^35

Neither shall you swear by your head, for you can't make one hair white or black. ^36

But let your 'Yes' be 'Yes' and your 'No' be 'No.' Whatever is more than these is of the evil one. ^37

"You have heard that it was said, 'An eye for an eye, and a tooth for a tooth.'{Exodus 21:24; Leviticus 24:20; Deuteronomy 19:21} ^38

But I tell you, don't resist him who is evil; but whoever strikes you on your right cheek, turn to him the other also. ^39

If anyone sues you to take away your coat, let him have your cloak also. ^40

Whoever compels you to go one mile, go with him two. ^41

Give to him who asks you, and don't turn away him who desires to borrow from you. ^42

"You have heard that it was said, 'You shall love your neighbor, and hate your enemy.'{Leviticus 19:18} ^43

But I tell you, love your enemies, bless those who curse you, do good to those who hate you, and pray for those who mistreat you and persecute you, ^44

that you may be children of your Father who is in heaven. For he makes his sun to rise on the evil and the good, and sends rain on the just and the unjust. ^45

For if you love those who love you, what reward do you have? Don't even the tax collectors do the same? ^46

If you only greet your friends, what more do you do than others? Don't even the tax collectors do the same? ^47

Therefore you shall be perfect, just as your [[people/YHVH_2|Father in heaven]] is perfect. ^48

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