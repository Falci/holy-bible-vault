---
type: chapter
book: Mark 
book_id: 41 
chapter: 5
verses: 43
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
## Chapter 5
They came to the other side of the sea, into the country of the Gadarenes. ^1

When he had come out of the boat, immediately there met him out of the tombs a man with an unclean spirit, ^2

who had his dwelling in the tombs.  Nobody could bind him any more, not even with chains, ^3

because he had been often bound with fetters and chains, and the chains had been torn apart by him, and the fetters broken in pieces.  Nobody had the strength to tame him. ^4

Always, night and day, in the tombs and in the mountains, he was crying out, and cutting himself with stones. ^5

When he saw [[people/YHVH|Jesus]] from afar, he ran and bowed down to him, ^6

and crying out with a loud voice, he said, "What have I to do with you, [[people/YHVH|Jesus]], you Son of the Most High [[people/YHVH|God]]?  I adjure you by God, don't torment me." ^7

For he said to him, "Come out of the man, you unclean spirit!" ^8

He asked him, "What is your name?"  He said to him, "My name is [[people/Legion|Legion]], for we are many." ^9

He begged him much that he would not send them away out of the country. ^10

Now there was on the mountainside a great herd of pigs feeding. ^11

All the demons begged him, saying, "Send us into the pigs, that we may enter into them." ^12

At once [[people/YHVH|Jesus]] gave them permission.  The unclean spirits came out and entered into the pigs.  The herd of about two thousand rushed down the steep bank into the sea, and they were drowned in the sea. ^13

Those who fed them fled, and told it in the city and in the country. The people came to see what it was that had happened. ^14

They came to [[people/YHVH|Jesus]], and saw him who had been possessed by demons sitting, clothed, and in his right mind, even him who had the legion; and they were afraid. ^15

Those who saw it declared to them how it happened to him who was possessed by demons, and about the pigs. ^16

They began to beg him to depart from their region. ^17

As he was entering into the boat, he who had been possessed by demons begged him that he might be with him. ^18

He didn't allow him, but said to him, "Go to your house, to your friends, and tell them what great things the [[people/YHVH|Lord]] has done for you, and how he had mercy on you." ^19

He went his way, and began to proclaim in Decapolis how [[people/YHVH|Jesus]] had done great things for him, and everyone marveled. ^20

When [[people/YHVH|Jesus]] had crossed back over in the boat to the other side, a great multitude was gathered to him; and he was by the sea. ^21

Behold, one of the rulers of the synagogue, [[people/Jairus|Jairus]] by name, came; and seeing him, he fell at his feet, ^22

and begged him much, saying, "My little daughter is at the point of death.  Please come and lay your hands on her, that she may be made healthy, and live." ^23

He went with him, and a great multitude followed him, and they pressed upon him on all sides. ^24

A certain woman, who had an issue of blood for twelve years, ^25

and had suffered many things by many physicians, and had spent all that she had, and was no better, but rather grew worse, ^26

having heard the things concerning [[people/YHVH|Jesus]], came up behind him in the crowd, and touched his clothes. ^27

For she said, "If I just touch his clothes, I will be made well." ^28

Immediately the flow of her blood was dried up, and she felt in her body that she was healed of her affliction. ^29

Immediately [[people/YHVH|Jesus]], perceiving in himself that the power had gone out from him, turned around in the crowd, and asked, "Who touched my clothes?" ^30

His disciples said to him, "You see the multitude pressing against you, and you say, 'Who touched me?'" ^31

He looked around to see her who had done this thing. ^32

But the woman, fearing and trembling, knowing what had been done to her, came and fell down before him, and told him all the truth. ^33

He said to her, "[[people/Daughter|Daughter]], your faith has made you well. Go in peace, and be cured of your disease." ^34

While he was still speaking, they came from the synagogue ruler's house saying, "Your daughter is dead.  Why bother the [[people/YHVH|Teacher]] any more?" ^35

But [[people/YHVH|Jesus]], when he heard the message spoken, immediately said to the ruler of the synagogue, "Don't be afraid, only believe." ^36

He allowed no one to follow him, except [[people/Simon|Peter]], [[people/James|James]], and [[people/John_2|John]] the brother of James. ^37

He came to the synagogue ruler's house, and he saw an uproar, weeping, and great wailing. ^38

When he had entered in, he said to them, "Why do you make an uproar and weep?  The child is not dead, but is asleep." ^39

They ridiculed him.  But he, having put them all out, took the father of the child and her mother and those who were with him, and went in where the child was lying. ^40

Taking the child by the hand, he said to her, "[[people/Talitha|Talitha]] cumi;" which means, being interpreted, "Girl, I tell you, get up." ^41

Immediately the girl rose up, and walked, for she was twelve years old.  They were amazed with great amazement. ^42

He strictly ordered them that no one should know this, and commanded that something should be given to her to eat. ^43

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