---
type: chapter
book: John 
book_id: 43 
chapter: 11
verses: 57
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
## Chapter 11
Now a certain man was sick, [[people/Lazarus_2|Lazarus]] from Bethany, of the village of [[people/Mary_3|Mary]] and her sister, [[people/Martha|Martha]]. ^1

It was that [[people/Mary_3|Mary]] who had anointed the [[people/YHVH|Lord]] with ointment, and wiped his feet with her hair, whose brother, [[people/Lazarus_2|Lazarus]], was sick. ^2

The sisters therefore sent to him, saying, "[[people/YHVH|Lord]], behold, he for whom you have great affection is sick." ^3

But when [[people/YHVH|Jesus]] heard it, he said, "This sickness is not to death, but for the glory of [[people/YHVH|God]], that God's Son may be glorified by it." ^4

Now [[people/YHVH|Jesus]] loved [[people/Martha|Martha]], and her sister, and [[people/Lazarus_2|Lazarus]]. ^5

When therefore he heard that he was sick, he stayed two days in the place where he was. ^6

Then after this he said to the disciples, "Let's go into Judea again." ^7

The disciples told him, "[[people/YHVH|Rabbi]], the Jews were just trying to stone you, and are you going there again?" ^8

[[people/YHVH|Jesus]] answered, "Aren't there twelve hours of daylight? If a man walks in the day, he doesn't stumble, because he sees the light of this world. ^9

But if a man walks in the night, he stumbles, because the light isn't in him." ^10

He said these things, and after that, he said to them, "Our friend, [[people/Lazarus_2|Lazarus]], has fallen asleep, but I am going so that I may awake him out of sleep." ^11

The disciples therefore said, "[[people/YHVH|Lord]], if he has fallen asleep, he will recover." ^12

Now [[people/YHVH|Jesus]] had spoken of his death, but they thought that he spoke of taking rest in sleep. ^13

So [[people/YHVH|Jesus]] said to them plainly then, "[[people/Lazarus_2|Lazarus]] is dead. ^14

I am glad for your sakes that I was not there, so that you may believe.  Nevertheless, let's go to him." ^15

[[people/Thomas|Thomas]] therefore, who is called [[people/Thomas|Didymus]],{"Didymus" means "Twin"} said to his fellow disciples, "Let's go also, that we may die with him." ^16

So when [[people/YHVH|Jesus]] came, he found that he had been in the tomb four days already. ^17

Now Bethany was near Jerusalem, about fifteen stadia{15 stadia is about 2.8 kilometers or 1.7 miles} away. ^18

Many of the Jews had joined the women around [[people/Martha|Martha]] and [[people/Mary_3|Mary]], to console them concerning their brother. ^19

Then when [[people/Martha|Martha]] heard that [[people/YHVH|Jesus]] was coming, she went and met him, but [[people/Mary_3|Mary]] stayed in the house. ^20

Therefore [[people/Martha|Martha]] said to [[people/YHVH|Jesus]], "[[people/YHVH|Lord]], if you would have been here, my brother wouldn't have died. ^21

Even now I know that, whatever you ask of [[people/YHVH_2|God]], God will give you." ^22

[[people/YHVH|Jesus]] said to her, "Your brother will rise again." ^23

[[people/Martha|Martha]] said to him, "I know that he will rise again in the resurrection at the last day." ^24

[[people/YHVH|Jesus]] said to her, "I am the resurrection and the life. He who believes in me will still live, even if he dies. ^25

Whoever lives and believes in me will never die. Do you believe this?" ^26

She said to him, "Yes, [[people/YHVH|Lord]].  I have come to believe that you are the [[people/YHVH|Christ]], God's Son, he who comes into the world." ^27

When she had said this, she went away, and called [[people/Mary_3|Mary]], her sister, secretly, saying, "The [[people/YHVH|Teacher]] is here, and is calling you." ^28

When she heard this, she arose quickly, and went to him. ^29

Now [[people/YHVH|Jesus]] had not yet come into the village, but was in the place where [[people/Martha|Martha]] met him. ^30

Then the Jews who were with her in the house, and were consoling her, when they saw [[people/Mary_3|Mary]], that she rose up quickly and went out, followed her, saying, "She is going to the tomb to weep there." ^31

Therefore when [[people/Mary_3|Mary]] came to where [[people/YHVH|Jesus]] was, and saw him, she fell down at his feet, saying to him, "[[people/YHVH|Lord]], if you would have been here, my brother wouldn't have died." ^32

When [[people/YHVH|Jesus]] therefore saw her weeping, and the Jews weeping who came with her, he groaned in the spirit, and was troubled, ^33

and said, "Where have you laid him?"  They told him, "[[people/YHVH|Lord]], come and see." ^34

[[people/YHVH|Jesus]] wept. ^35

The Jews therefore said, "See how much affection he had for him!" ^36

Some of them said, "Couldn't this man, who opened the eyes of him who was blind, have also kept this man from dying?" ^37

[[people/YHVH|Jesus]] therefore, again groaning in himself, came to the tomb. Now it was a cave, and a stone lay against it. ^38

[[people/YHVH|Jesus]] said, "Take away the stone."  [[people/Martha|Martha]], the sister of him who was dead, said to him, "[[people/YHVH|Lord]], by this time there is a stench, for he has been dead four days." ^39

[[people/YHVH|Jesus]] said to her, "Didn't I tell you that if you believed, you would see [[people/YHVH|God]]'s glory?" ^40

So they took away the stone from the place where the dead man was lying.{NU omits "from the place where the dead man was lying."} [[people/YHVH|Jesus]] lifted up his eyes, and said, "[[people/YHVH_2|Father]], I thank you that you listened to me. ^41

I know that you always listen to me, but because of the multitude that stands around I said this, that they may believe that you sent me." ^42

When he had said this, he cried with a loud voice, "[[people/Lazarus_2|Lazarus]], come out!" ^43

He who was dead came out, bound hand and foot with wrappings, and his face was wrapped around with a cloth.  [[people/YHVH|Jesus]] said to them, "Free him, and let him go." ^44

Therefore many of the Jews, who came to [[people/Mary_3|Mary]] and saw what Jesus did, believed in him. ^45

But some of them went away to the Pharisees, and told them the things which [[people/YHVH|Jesus]] had done. ^46

The chief priests therefore and the Pharisees gathered a council, and said, "What are we doing?  For this man does many signs. ^47

If we leave him alone like this, everyone will believe in him, and the Romans will come and take away both our place and our nation." ^48

But a certain one of them, [[people/Caiaphas|Caiaphas]], being high priest that year, said to them, "You know nothing at all, ^49

nor do you consider that it is advantageous for us that one man should die for the people, and that the whole nation not perish." ^50

Now he didn't say this of himself, but being high priest that year, he prophesied that [[people/YHVH|Jesus]] would die for the nation, ^51

and not for the nation only, but that he might also gather together into one the children of [[people/YHVH|God]] who are scattered abroad. ^52

So from that day forward they took counsel that they might put him to death. ^53

[[people/YHVH|Jesus]] therefore walked no more openly among the Jews, but departed from there into the country near the wilderness, to a city called Ephraim.  He stayed there with his disciples. ^54

Now the Passover of the Jews was at hand.  Many went up from the country to Jerusalem before the Passover, to purify themselves. ^55

Then they sought for [[people/YHVH|Jesus]] and spoke one with another, as they stood in the temple, "What do you think--that he isn't coming to the feast at all?" ^56

Now the chief priests and the Pharisees had commanded that if anyone knew where he was, he should report it, that they might seize him. ^57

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