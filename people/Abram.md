---
type: person
person_id: Abram_1
---
# Abram 



## Relationships
 - [[books/Genesis/Genesis 11#^26|Genesis 11:26]]: son of [[Terah|Terah]] 
 - [[books/Genesis/Genesis 11#^29|Genesis 11:29]]: husband of [[Sarai|Sarai]] 
 - [[books/Genesis/Genesis 14#^13|Genesis 14:13]]: ally of [[Mamre|Mamre]] 
 - [[books/Genesis/Genesis 14#^13|Genesis 14:13]]: ally of [[Aner|Aner]] 
 - [[books/Genesis/Genesis 14#^13|Genesis 14:13]]: ally of [[Eshcol|Eshcol]] 
 - [[books/Genesis/Genesis 15#^2|Genesis 15:2]]: original heir of [[Eliezer|Eliezer]] 
 - [[books/Genesis/Genesis 16#^2|Genesis 16:2]]: concubinator of [[Hagar|Hagar]] 
 - [[books/Genesis/Genesis 16#^16|Genesis 16:16]]: father of [[Ishmael|Ishmael]] 
 - [[books/Genesis/Genesis 17#^19|Genesis 17:19]]: father of [[Isaac|Isaac]] 
 - [[books/Genesis/Genesis 20#^12|Genesis 20:12]]: half-brother of [[Sarai|Sarai]] 
 - [[books/Genesis/Genesis 25#^1|Genesis 25:1]]: husband of [[Keturah|Keturah]] 
 - [[books/Genesis/Genesis 25#^2|Genesis 25:2]]: father of [[Zimran|Zimran]] 
 - [[books/Genesis/Genesis 25#^2|Genesis 25:2]]: father of [[Jokshan|Jokshan]] 
 - [[books/Genesis/Genesis 25#^2|Genesis 25:2]]: father of [[Medan|Medan]] 
 - [[books/Genesis/Genesis 25#^2|Genesis 25:2]]: father of [[Midian|Midian]] 
 - [[books/Genesis/Genesis 25#^2|Genesis 25:2]]: father of [[Ishbak|Ishbak]] 
 - [[books/Genesis/Genesis 25#^2|Genesis 25:2]]: father of [[Shuah|Shuah]] 
 - [[books/Genesis/Genesis 26#^24|Genesis 26:24]]: servant of [[YHVH|YHVH]] 


```dataviewjs
const currentPath = dv.current().file.path;
const chapters = dv.pages().where(p => p.type === "chapter");
let results = [];

for (let p of chapters) {
    // Load the actual text content of the chapter file
    const content = await dv.io.load(p.file.path);
    const lines = content.split('\n');

    // Find the line that links to the current file
    const matchingLine = lines.find(line => line.includes(`[[${currentPath.replace('.md', '')}`) || line.includes(`${p.file.outlinks.find(ol => ol.path === currentPath)?.display}]]`));

    if (matchingLine) {
        // Extract the anchor (the block ID after the ^)
        const anchorMatch = matchingLine.match(/\^(\d+)/);
        const anchor = anchorMatch ? anchorMatch[1] : "";
        
        // Construct display: "Exodus 2:5"
        const display = `${p.book} ${p.chapter}${anchor ? ":" + anchor : ""}`;
        
        // Link to the block: [[Exodus 2#^5|Exodus 2:5]]
        results.push(dv.fileLink(`${p.file.name}#^${anchor}`, false, display));
    }
}

dv.header(2, 'Mention in verses:')
if (results.length > 0) {
    dv.list(results);
} else {
	dv.paragraph('No verses found')
}
```