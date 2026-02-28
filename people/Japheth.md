---
type: person
person_id: Japheth_1
---
# Japheth 



## Relationships
 - [[books/Genesis/Genesis 5#^32|Genesis 5:32]]: son of [[Noah|Noah]] 
 - [[books/Genesis/Genesis 10#^2|Genesis 10:2]]: father of [[Gomer|Gomer]] 
 - [[books/Genesis/Genesis 10#^2|Genesis 10:2]]: father of [[Magog|Magog]] 
 - [[books/Genesis/Genesis 10#^2|Genesis 10:2]]: father of [[Madai|Madai]] 
 - [[books/Genesis/Genesis 10#^2|Genesis 10:2]]: father of [[Javan|Javan]] 
 - [[books/Genesis/Genesis 10#^2|Genesis 10:2]]: father of [[Tubal|Tubal]] 
 - [[books/Genesis/Genesis 10#^2|Genesis 10:2]]: father of [[Meshech|Meshech]] 
 - [[books/Genesis/Genesis 10#^2|Genesis 10:2]]: father of [[Tiras|Tiras]] 
 - [[books/Genesis/Genesis 10#^2|Genesis 10:2]]: father of [[Elishah_2|Elishah]] 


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