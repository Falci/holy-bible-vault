---
type: chapter
book: Acts 
book_id: 44 
chapter: 7
verses: 60
---
# Acts 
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
The high priest said, "Are these things so?" ^1

He said, "Brothers and fathers, listen.  The [[people/YHVH|God]] of glory appeared to our father [[people/Abram|Abraham]], when he was in Mesopotamia, before he lived in Haran, ^2

and said to him, 'Get out of your land, and from your relatives, and come into a land which I will show you.'{Genesis 12:1} ^3

Then he came out of the land of the Chaldaeans, and lived in Haran. From there, when his father was dead, God moved him into this land, where you are now living. ^4

He gave him no inheritance in it, no, not so much as to set his foot on.  He promised that he would give it to him for a possession, and to his seed after him, when he still had no child. ^5

[[people/YHVH|God]] spoke in this way:  that his seed would live as aliens in a strange land, and that they would be enslaved and mistreated for four hundred years. ^6

'I will judge the nation to which they will be in bondage,' said [[people/YHVH|God]], 'and after that will they come out, and serve me in this place.'{Genesis 15:13-14} ^7

He gave him the covenant of circumcision.  So Abraham became the father of [[people/Isaac|Isaac]], and circumcised him the eighth day. Isaac became the father of [[people/Jacob|Jacob]], and Jacob became the father of the twelve patriarchs. ^8

"The patriarchs, moved with jealousy against [[people/Joseph|Joseph]], sold him into Egypt.  [[people/YHVH|God]] was with him, ^9

and delivered him out of all his afflictions, and gave him favor and wisdom before [[people/Pharaoh_2|Pharaoh]], king of Egypt. He made him governor over Egypt and all his house. ^10

Now a famine came over all the land of Egypt and Canaan, and great affliction.  Our fathers found no food. ^11

But when [[people/Jacob|Jacob]] heard that there was grain in Egypt, he sent out our fathers the first time. ^12

On the second time [[people/Joseph|Joseph]] was made known to his brothers, and Joseph's race was revealed to [[people/Pharaoh_2|Pharaoh]]. ^13

[[people/Joseph|Joseph]] sent, and summoned [[people/Jacob|Jacob]], his father, and all his relatives, seventy-five souls. ^14

[[people/Jacob|Jacob]] went down into Egypt, and he died, himself and our fathers, ^15

and they were brought back to Shechem, and laid in the tomb that [[people/Abram|Abraham]] bought for a price in silver from the children of [[people/Hamor|Hamor]] of Shechem. ^16

"But as the time of the promise came close which [[people/YHVH|God]] had sworn to [[people/Abram|Abraham]], the people grew and multiplied in Egypt, ^17

until there arose a different king, who didn't know [[people/Joseph|Joseph]]. ^18

The same took advantage of our race, and mistreated our fathers, and forced them to throw out their babies, so that they wouldn't stay alive. ^19

At that time [[people/Moses|Moses]] was born, and was exceedingly handsome. He was nourished three months in his father's house. ^20

When he was thrown out, [[people/Pharaoh_3|Pharaoh]]'s daughter took him up, and reared him as her own son. ^21

[[people/Moses|Moses]] was instructed in all the wisdom of the Egyptians. He was mighty in his words and works. ^22

But when he was forty years old, it came into his heart to visit his brothers{The word for "brothers" here and where the context allows may be also correctly translated "brothers and sisters" or "siblings."}, the children of [[people/Jacob|Israel]]. ^23

Seeing one of them suffer wrong, he defended him, and avenged him who was oppressed, striking the Egyptian. ^24

He supposed that his brothers understood that [[people/YHVH|God]], by his hand, was giving them deliverance; but they didn't understand. ^25

"The day following, he appeared to them as they fought, and urged them to be at peace again, saying, 'Sirs, you are brothers. Why do you wrong one another?' ^26

But he who did his neighbor wrong pushed him away, saying, 'Who made you a ruler and a judge over us? ^27

Do you want to kill me, as you killed the Egyptian yesterday?'{Exodus 2:14} ^28

[[people/Moses|Moses]] fled at this saying, and became a stranger in the land of Midian, where he became the father of two sons. ^29

"When forty years were fulfilled, an angel of the Lord appeared to him in the wilderness of Mount Sinai, in a flame of fire in a bush. ^30

When [[people/Moses|Moses]] saw it, he wondered at the sight.  As he came close to see, a voice of the [[people/YHVH|Lord]] came to him, ^31

'I am the God of your fathers, the God of Abraham, the God of Isaac, and the God of Jacob.'{Exodus 3:6} [[people/Moses|Moses]] trembled, and dared not look. ^32

The [[people/YHVH|Lord]] said to him, 'Take your sandals off of your feet, for the place where you stand is holy ground. ^33

I have surely seen the affliction of my people that is in Egypt, and have heard their groaning.  I have come down to deliver them. Now come, I will send you into Egypt.'{Exodus 3:5,7-8,10} ^34

"This [[people/Moses|Moses]], whom they refused, saying, 'Who made you a ruler and a judge?'--[[people/YHVH|God]] has sent him as both a ruler and a deliverer by the hand of the angel who appeared to him in the bush. ^35

This man led them out, having worked wonders and signs in Egypt, in the Red Sea, and in the wilderness for forty years. ^36

This is that [[people/Moses|Moses]], who said to the children of [[people/Jacob|Israel]], 'The Lord our [[people/YHVH|God]] will raise up a prophet for you from among your brothers, like me.{TR adds "You shall listen to him."}'{Deuteronomy 18:15} ^37

This is he who was in the assembly in the wilderness with the angel that spoke to him on Mount Sinai, and with our fathers, who received living oracles to give to us, ^38

to whom our fathers wouldn't be obedient, but rejected him, and turned back in their hearts to Egypt, ^39

saying to [[people/Aaron|Aaron]], 'Make us gods that will go before us, for as for this [[people/Moses|Moses]], who led us out of the land of Egypt, we don't know what has become of him.'{Exodus 32:1} ^40

They made a calf in those days, and brought a sacrifice to the idol, and rejoiced in the works of their hands. ^41

But [[people/YHVH|God]] turned, and gave them up to serve the army of the sky, as it is written in the book of the prophets, 'Did you offer to me slain animals and sacrifices forty years in the wilderness, O house of Israel? ^42

You took up the tent of Moloch, the star of your god Rephan, the figures which you made to worship.  I will carry you away{Amos 5:25-27} beyond Babylon.' ^43

"Our fathers had the tent of the testimony in the wilderness, even as he who spoke to [[people/Moses|Moses]] commanded him to make it according to the pattern that he had seen; ^44

which also our fathers, in their turn, brought in with [[people/Joshua|Joshua]] when they entered into the possession of the nations, whom [[people/YHVH|God]] drove out before the face of our fathers, to the days of [[people/David|David]], ^45

who found favor in the sight of [[people/YHVH|God]], and asked to find a habitation for the [[people/YHVH|God of Jacob]]. ^46

But [[people/Solomon|Solomon]] built him a house. ^47

However, [[people/YHVH|the Most High]] doesn't dwell in temples made with hands, as the prophet says, ^48

'heaven is my throne, and the earth a footstool for my feet. What kind of house will you build me?' says the Lord; 'or what is the place of my rest? ^49

Didn't my hand make all these things?'{Isaiah 66:1-2} ^50

"You stiff-necked and uncircumcised in heart and ears, you always resist the Holy Spirit!  As your fathers did, so you do. ^51

Which of the prophets didn't your fathers persecute? They killed those who foretold the coming of the [[people/YHVH|Righteous One]], of whom you have now become betrayers and murderers. ^52

You received the law as it was ordained by angels, and didn't keep it!" ^53

Now when they heard these things, they were cut to the heart, and they gnashed at him with their teeth. ^54

But he, being full of the Holy Spirit, looked up steadfastly into heaven, and saw the glory of [[people/YHVH|God]], and [[people/YHVH|Jesus]] standing on the right hand of God, ^55

and said, "Behold, I see the heavens opened, and the [[people/YHVH|Son of Man]] standing at the right hand of [[people/YHVH|God]]!" ^56

But they cried out with a loud voice, and stopped their ears, and rushed at him with one accord. ^57

They threw him out of the city, and stoned him. The witnesses placed their garments at the feet of a young man named [[people/Saul_2|Saul]]. ^58

They stoned [[people/Stephen|Stephen]] as he called out, saying, "[[people/YHVH|Lord Jesus]], receive my spirit!" ^59

He kneeled down, and cried with a loud voice, "[[people/YHVH|Lord]], don't hold this sin against them!"  When he had said this, he fell asleep. ^60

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