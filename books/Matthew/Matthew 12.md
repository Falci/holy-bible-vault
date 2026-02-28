---
type: chapter
book: Matthew 
book_id: 40 
chapter: 12
verses: 50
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
## Chapter 12
At that time, [[people/YHVH|Jesus]] went on the Sabbath day through the grain fields. His disciples were hungry and began to pluck heads of grain and to eat. ^1

But the Pharisees, when they saw it, said to him, "Behold, your disciples do what is not lawful to do on the Sabbath." ^2

But he said to them, "Haven't you read what [[people/David|David]] did, when he was hungry, and those who were with him; ^3

how he entered into the house of [[people/YHVH|God]], and ate the show bread, which was not lawful for him to eat, neither for those who were with him, but only for the priests?{1 Samuel 21:3-6} ^4

Or have you not read in the law, that on the Sabbath day, the priests in the temple profane the Sabbath, and are guiltless? ^5

But I tell you that one greater than the temple is here. ^6

But if you had known what this means, 'I desire mercy, and not sacrifice,'{Hosea 6:6} you would not have condemned the guiltless. ^7

For the [[people/YHVH|Son of Man]] is [[people/YHVH|Lord of the Sabbath]]." ^8

He departed there, and went into their synagogue. ^9

And behold there was a man with a withered hand. They asked him, "Is it lawful to heal on the Sabbath day?" that they might accuse him. ^10

He said to them, "What man is there among you, who has one sheep, and if this one falls into a pit on the Sabbath day, won't he grab on to it, and lift it out? ^11

Of how much more value then is a man than a sheep! Therefore it is lawful to do good on the Sabbath day." ^12

Then he told the man, "Stretch out your hand."  He stretched it out; and it was restored whole, just like the other. ^13

But the Pharisees went out, and conspired against him, how they might destroy him. ^14

[[people/YHVH|Jesus]], perceiving that, withdrew from there.  Great multitudes followed him; and he healed them all, ^15

and charged them that they should not make him known: ^16

that it might be fulfilled which was spoken through [[people/Isaiah|Isaiah]] the prophet, saying, ^17

"Behold, my servant whom I have chosen; my beloved in whom my soul is well pleased:  I will put my Spirit on him. He will proclaim justice to the nations. ^18

He will not strive, nor shout; neither will anyone hear his voice in the streets. ^19

He won't break a bruised reed.  He won't quench a smoking flax, until he leads justice to victory. ^20

In his name, the nations will hope."{Isaiah 42:1-4} ^21

Then one possessed by a demon, blind and mute, was brought to him and he healed him, so that the blind and mute man both spoke and saw. ^22

All the multitudes were amazed, and said, "Can this be the son of David?" ^23

But when the Pharisees heard it, they said, "This man does not cast out demons, except by [[people/Satan|Beelzebul]], the prince of the demons." ^24

Knowing their thoughts, [[people/YHVH|Jesus]] said to them, "Every kingdom divided against itself is brought to desolation, and every city or house divided against itself will not stand. ^25

If [[people/Satan|Satan]] casts out Satan, he is divided against himself. How then will his kingdom stand? ^26

If I by [[people/Satan|Beelzebul]] cast out demons, by whom do your children cast them out?  Therefore they will be your judges. ^27

But if I by the Spirit of [[people/YHVH|God]] cast out demons, then the Kingdom of God has come upon you. ^28

Or how can one enter into the house of the strong man, and plunder his goods, unless he first bind the strong man? Then he will plunder his house. ^29

"He who is not with me is against me, and he who doesn't gather with me, scatters. ^30

Therefore I tell you, every sin and blasphemy will be forgiven men, but the blasphemy against the Spirit will not be forgiven men. ^31

Whoever speaks a word against the [[people/YHVH|Son of Man]], it will be forgiven him; but whoever speaks against the Holy Spirit, it will not be forgiven him, neither in this age, nor in that which is to come. ^32

"Either make the tree good, and its fruit good, or make the tree corrupt, and its fruit corrupt; for the tree is known by its fruit. ^33

You offspring of vipers, how can you, being evil, speak good things? For out of the abundance of the heart, the mouth speaks. ^34

The good man out of his good treasure brings out good things, and the evil man out of his evil treasure{TR adds "of the heart"} brings out evil things. ^35

I tell you that every idle word that men speak, they will give account of it in the day of judgment. ^36

For by your words you will be justified, and by your words you will be condemned." ^37

Then certain of the scribes and Pharisees answered, "[[people/YHVH|Teacher]], we want to see a sign from you." ^38

But he answered them, "An evil and adulterous generation seeks after a sign, but no sign will be given it but the sign of [[people/Jonah|Jonah]] the prophet. ^39

For as [[people/Jonah|Jonah]] was three days and three nights in the belly of the whale, so will the [[people/YHVH|Son of Man]] be three days and three nights in the heart of the earth. ^40

The men of Nineveh will stand up in the judgment with this generation, and will condemn it, for they repented at the preaching of [[people/Jonah|Jonah]]; and behold, someone greater than Jonah is here. ^41

The queen of the south will rise up in the judgment with this generation, and will condemn it, for she came from the ends of the earth to hear the wisdom of [[people/Solomon|Solomon]]; and behold, someone greater than Solomon is here. ^42

But the unclean spirit, when he is gone out of the man, passes through waterless places, seeking rest, and doesn't find it. ^43

Then he says, 'I will return into my house from which I came out,' and when he has come back, he finds it empty, swept, and put in order. ^44

Then he goes, and takes with himself seven other spirits more evil than he is, and they enter in and dwell there. The last state of that man becomes worse than the first. Even so will it be also to this evil generation." ^45

While he was yet speaking to the multitudes, behold, his mother and his brothers stood outside, seeking to speak to him. ^46

One said to him, "Behold, your mother and your brothers stand outside, seeking to speak to you." ^47

But he answered him who spoke to him, "Who is my mother? Who are my brothers?" ^48

He stretched out his hand towards his disciples, and said, "Behold, my mother and my brothers! ^49

For whoever does the will of my Father who is in heaven, he is my brother, and sister, and mother." ^50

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