---
type: chapter
book: Luke 
book_id: 42 
chapter: 8
verses: 56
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
## Chapter 8
It happened soon afterwards, that he went about through cities and villages, preaching and bringing the good news of the Kingdom of [[people/YHVH|God]].  With him were the twelve, ^1

and certain women who had been healed of evil spirits and infirmities:  Mary who was called Magdalene, from whom seven demons had gone out; ^2

and [[people/Joanna|Joanna]], the wife of Chuzas, [[people/Herod_2|Herod]]'s steward; [[people/Susanna|Susanna]]; and many others; who served them{TR reads "him" instead of "them"} from their possessions. ^3

When a great multitude came together, and people from every city were coming to him, he spoke by a parable. ^4

"The farmer went out to sow his seed.  As he sowed, some fell along the road, and it was trampled under foot, and the birds of the sky devoured it. ^5

Other seed fell on the rock, and as soon as it grew, it withered away, because it had no moisture. ^6

Other fell amid the thorns, and the thorns grew with it, and choked it. ^7

Other fell into the good ground, and grew, and brought forth fruit one hundred times."  As he said these things, he called out, "He who has ears to hear, let him hear!" ^8

Then his disciples asked him, "What does this parable mean?" ^9

He said, "To you it is given to know the mysteries of the Kingdom of [[people/YHVH|God]], but to the rest in parables; that 'seeing they may not see, and hearing they may not understand.'{Isaiah 6:9} ^10

Now the parable is this:  The seed is the word of [[people/YHVH|God]]. ^11

Those along the road are those who hear, then [[people/Satan|the devil]] comes, and takes away the word from their heart, that they may not believe and be saved. ^12

Those on the rock are they who, when they hear, receive the word with joy; but these have no root, who believe for a while, then fall away in time of temptation. ^13

That which fell among the thorns, these are those who have heard, and as they go on their way they are choked with cares, riches, and pleasures of life, and bring no fruit to maturity. ^14

That in the good ground, these are such as in an honest and good heart, having heard the word, hold it tightly, and bring forth fruit with patience. ^15

"No one, when he has lit a lamp, covers it with a container, or puts it under a bed; but puts it on a stand, that those who enter in may see the light. ^16

For nothing is hidden, that will not be revealed; nor anything secret, that will not be known and come to light. ^17

Be careful therefore how you hear.  For whoever has, to him will be given; and whoever doesn't have, from him will be taken away even that which he thinks he has." ^18

His mother and brothers came to him, and they could not come near him for the crowd. ^19

It was told him by some saying, "Your mother and your brothers stand outside, desiring to see you." ^20

But he answered them, "My mother and my brothers are these who hear the word of [[people/YHVH|God]], and do it." ^21

Now it happened on one of those days, that he entered into a boat, himself and his disciples, and he said to them, "Let's go over to the other side of the lake." So they launched out. ^22

But as they sailed, he fell asleep.  A wind storm came down on the lake, and they were taking on dangerous amounts of water. ^23

They came to him, and awoke him, saying, "[[people/YHVH|Master]], master, we are dying!"  He awoke, and rebuked the wind and the raging of the water, and they ceased, and it was calm. ^24

He said to them, "Where is your faith?"  Being afraid they marveled, saying one to another, "Who is this, then, that he commands even the winds and the water, and they obey him?" ^25

They arrived at the country of the Gadarenes, which is opposite Galilee. ^26

When Jesus stepped ashore, a certain man out of the city who had demons for a long time met him.  He wore no clothes, and didn't live in a house, but in the tombs. ^27

When he saw [[people/YHVH|Jesus]], he cried out, and fell down before him, and with a loud voice said, "What do I have to do with you, Jesus, you [[people/YHVH|Son of the Most High God]]?  I beg you, don't torment me!" ^28

For Jesus was commanding the unclean spirit to come out of the man. For the unclean spirit had often seized the man. He was kept under guard, and bound with chains and fetters. Breaking the bands apart, he was driven by the demon into the desert. ^29

[[people/YHVH|Jesus]] asked him, "What is your name?"  He said, "[[people/Legion|Legion]]," for many demons had entered into him. ^30

They begged him that he would not command them to go into the abyss. ^31

Now there was there a herd of many pigs feeding on the mountain, and they begged him that he would allow them to enter into those. He allowed them. ^32

The demons came out from the man, and entered into the pigs, and the herd rushed down the steep bank into the lake, and were drowned. ^33

When those who fed them saw what had happened, they fled, and told it in the city and in the country. ^34

People went out to see what had happened.  They came to [[people/YHVH|Jesus]], and found the man from whom the demons had gone out, sitting at Jesus' feet, clothed and in his right mind; and they were afraid. ^35

Those who saw it told them how he who had been possessed by demons was healed. ^36

All the people of the surrounding country of the Gadarenes asked him to depart from them, for they were very much afraid. He entered into the boat, and returned. ^37

But the man from whom the demons had gone out begged him that he might go with him, but Jesus sent him away, saying, ^38

"Return to your house, and declare what great things [[people/YHVH|God]] has done for you."  He went his way, proclaiming throughout the whole city what great things [[people/YHVH|Jesus]] had done for him. ^39

It happened, when [[people/YHVH|Jesus]] returned, that the multitude welcomed him, for they were all waiting for him. ^40

Behold, there came a man named [[people/Jairus|Jairus]], and he was a ruler of the synagogue.  He fell down at [[people/YHVH|Jesus]]' feet, and begged him to come into his house, ^41

for he had an only daughter, about twelve years of age, and she was dying.  But as he went, the multitudes pressed against him. ^42

A woman who had a flow of blood for twelve years, who had spent all her living on physicians, and could not be healed by any, ^43

came behind him, and touched the fringe{or, tassel} of his cloak, and immediately the flow of her blood stopped. ^44

[[people/YHVH|Jesus]] said, "Who touched me?"  When all denied it, [[people/Simon|Peter]] and those with him said, "[[people/YHVH|Master]], the multitudes press and jostle you, and you say, 'Who touched me?'" ^45

But [[people/YHVH|Jesus]] said, "Someone did touch me, for I perceived that power has gone out of me." ^46

When the woman saw that she was not hidden, she came trembling, and falling down before him declared to him in the presence of all the people the reason why she had touched him, and how she was healed immediately. ^47

He said to her, "[[people/Daughter|Daughter]], cheer up.  Your faith has made you well. Go in peace." ^48

While he still spoke, one from the ruler of the synagogue's house came, saying to him, "Your daughter is dead. Don't trouble the [[people/YHVH|Teacher]]." ^49

But [[people/YHVH|Jesus]] hearing it, answered him, "Don't be afraid. Only believe, and she will be healed." ^50

When he came to the house, he didn't allow anyone to enter in, except [[people/Simon|Peter]], [[people/John_2|John]], [[people/James|James]], the father of the child, and her mother. ^51

All were weeping and mourning her, but he said, "Don't weep. She isn't dead, but sleeping." ^52

They were ridiculing him, knowing that she was dead. ^53

But he put them all outside, and taking her by the hand, he called, saying, "Child, arise!" ^54

Her spirit returned, and she rose up immediately. He commanded that something be given to her to eat. ^55

Her parents were amazed, but he charged them to tell no one what had been done. ^56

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