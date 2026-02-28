---
type: chapter
book: Luke 
book_id: 42 
chapter: 9
verses: 62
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
## Chapter 9
He called the twelve{TR reads "his twelve disciples" instead of "the twelve"} together, and gave them power and authority over all demons, and to cure diseases. ^1

He sent them forth to preach the Kingdom of [[people/YHVH|God]], and to heal the sick. ^2

He said to them, "Take nothing for your journey--neither staffs, nor wallet, nor bread, nor money; neither have two coats apiece. ^3

Into whatever house you enter, stay there, and depart from there. ^4

As many as don't receive you, when you depart from that city, shake off even the dust from your feet for a testimony against them." ^5

They departed, and went throughout the villages, preaching the Good News, and healing everywhere. ^6

Now [[people/Herod_2|Herod]] the tetrarch heard of all that was done by him; and he was very perplexed, because it was said by some that [[people/John|John]] had risen from the dead, ^7

and by some that [[people/Elijah|Elijah]] had appeared, and by others that one of the old prophets had risen again. ^8

[[people/Herod_2|Herod]] said, "[[people/John|John]] I beheaded, but who is this, about whom I hear such things?"  He sought to see him. ^9

The apostles, when they had returned, told him what things they had done.  He took them, and withdrew apart to a deserted place of a city called Bethsaida. ^10

But the multitudes, perceiving it, followed him. He welcomed them, and spoke to them of the Kingdom of [[people/YHVH|God]], and he cured those who needed healing. ^11

The day began to wear away; and the twelve came, and said to him, "Send the multitude away, that they may go into the surrounding villages and farms, and lodge, and get food, for we are here in a deserted place." ^12

But he said to them, "You give them something to eat." They said, "We have no more than five loaves and two fish, unless we should go and buy food for all these people." ^13

For they were about five thousand men.  He said to his disciples, "Make them sit down in groups of about fifty each." ^14

They did so, and made them all sit down. ^15

He took the five loaves and the two fish, and looking up to the sky, he blessed them, and broke them, and gave them to the disciples to set before the multitude. ^16

They ate, and were all filled.  They gathered up twelve baskets of broken pieces that were left over. ^17

It happened, as he was praying alone, that the disciples were with him, and he asked them, "Who do the multitudes say that I am?" ^18

They answered, "'John the Baptizer,' but others say, '[[people/Elijah|Elijah]],' and others, that one of the old prophets is risen again." ^19

He said to them, "But who do you say that I am?" [[people/Simon|Peter]] answered, "The [[people/YHVH|Christ]] of [[people/YHVH|God]]." ^20

But he warned them, and commanded them to tell this to no one, ^21

saying, "The [[people/YHVH|Son of Man]] must suffer many things, and be rejected by the elders, chief priests, and scribes, and be killed, and the third day be raised up." ^22

He said to all, "If anyone desires to come after me, let him deny himself, take up his cross,{TR, NU add "daily"} and follow me. ^23

For whoever desires to save his life will lose it, but whoever will lose his life for my sake, the same will save it. ^24

For what does it profit a man if he gains the whole world, and loses or forfeits his own self? ^25

For whoever will be ashamed of me and of my words, of him will the [[people/YHVH|Son of Man]] be ashamed, when he comes in his glory, and the glory of the [[people/YHVH_2|Father]], and of the holy angels. ^26

But I tell you the truth:  There are some of those who stand here, who will in no way taste of death, until they see the Kingdom of [[people/YHVH|God]]." ^27

It happened about eight days after these sayings, that he took with him [[people/Simon|Peter]], [[people/John_2|John]], and [[people/James|James]], and went up onto the mountain to pray. ^28

As he was praying, the appearance of his face was altered, and his clothing became white and dazzling. ^29

Behold, two men were talking with him, who were [[people/Moses|Moses]] and [[people/Elijah|Elijah]], ^30

who appeared in glory, and spoke of his departure,{literally, "exodus"} which he was about to accomplish at Jerusalem. ^31

Now [[people/Simon|Peter]] and those who were with him were heavy with sleep, but when they were fully awake, they saw his glory, and the two men who stood with him. ^32

It happened, as they were parting from him, that [[people/Simon|Peter]] said to [[people/YHVH|Jesus]], "[[people/YHVH|Master]], it is good for us to be here. Let's make three tents:  one for you, and one for [[people/Moses|Moses]], and one for [[people/Elijah|Elijah]]," not knowing what he said. ^33

While he said these things, a cloud came and overshadowed them, and they were afraid as they entered into the cloud. ^34

A voice came out of the cloud, saying, "This is my beloved [[people/YHVH|Son]]. Listen to him!" ^35

When the voice came, [[people/YHVH|Jesus]] was found alone.  They were silent, and told no one in those days any of the things which they had seen. ^36

It happened on the next day, when they had come down from the mountain, that a great multitude met him. ^37

Behold, a man from the crowd called out, saying, "[[people/YHVH|Teacher]], I beg you to look at my son, for he is my only child. ^38

Behold, a spirit takes him, he suddenly cries out, and it convulses him so that he foams, and it hardly departs from him, bruising him severely. ^39

I begged your disciples to cast it out, and they couldn't." ^40

[[people/YHVH|Jesus]] answered, "Faithless and perverse generation, how long shall I be with you and bear with you? Bring your son here." ^41

While he was still coming, the demon threw him down and convulsed him violently.  But [[people/YHVH|Jesus]] rebuked the unclean spirit, and healed the boy, and gave him back to his father. ^42

They were all astonished at the majesty of [[people/YHVH|God]]. But while all were marveling at all the things which Jesus did, he said to his disciples, ^43

"Let these words sink into your ears, for the [[people/YHVH|Son of Man]] will be delivered up into the hands of men." ^44

But they didn't understand this saying.  It was concealed from them, that they should not perceive it, and they were afraid to ask him about this saying. ^45

There arose an argument among them about which of them was the greatest. ^46

[[people/YHVH|Jesus]], perceiving the reasoning of their hearts, took a little child, and set him by his side, ^47

and said to them, "Whoever receives this little child in my name receives me.  Whoever receives me receives him who sent me. For whoever is least among you all, this one will be great." ^48

[[people/John_2|John]] answered, "[[people/YHVH|Master]], we saw someone casting out demons in your name, and we forbade him, because he doesn't follow with us." ^49

[[people/YHVH|Jesus]] said to him, "Don't forbid him, for he who is not against us is for us." ^50

It came to pass, when the days were near that he should be taken up, he intently set his face to go to Jerusalem, ^51

and sent messengers before his face.  They went, and entered into a village of the Samaritans, so as to prepare for him. ^52

They didn't receive him, because he was traveling with his face set towards Jerusalem. ^53

When his disciples, [[people/James|James]] and [[people/John_2|John]], saw this, they said, "[[people/YHVH|Lord]], do you want us to command fire to come down from the sky, and destroy them, just as Elijah did?" ^54

But he turned and rebuked them, "You don't know of what kind of spirit you are. ^55

For the [[people/YHVH|Son of Man]] didn't come to destroy men's lives, but to save them."  They went to another village. ^56

As they went on the way, a certain man said to him, "I want to follow you wherever you go, Lord." ^57

[[people/YHVH|Jesus]] said to him, "The foxes have holes, and the birds of the sky have nests, but the [[people/YHVH|Son of Man]] has no place to lay his head." ^58

He said to another, "Follow me!"  But he said, "[[people/YHVH|Lord]], allow me first to go and bury my father." ^59

But Jesus said to him, "Leave the dead to bury their own dead, but you go and announce the Kingdom of [[people/YHVH|God]]." ^60

Another also said, "I want to follow you, [[people/YHVH|Lord]], but first allow me to bid farewell to those who are at my house." ^61

But [[people/YHVH|Jesus]] said to him, "No one, having put his hand to the plow, and looking back, is fit for the Kingdom of [[people/YHVH|God]]." ^62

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