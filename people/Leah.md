---
type: person
person_id: Leah_1
---
# Leah 



## Relationships
 - [[books/Genesis/Genesis 29#^16|Genesis 29:16]]: daughter of [[Laban|Laban]] 
 - [[books/Genesis/Genesis 29#^16|Genesis 29:16]]: sister of [[Rachel|Rachel]] 
 - [[books/Genesis/Genesis 29#^24|Genesis 29:24]]: lady of [[Zilpah|Zilpah]] 
 - [[books/Genesis/Genesis 29#^32|Genesis 29:32]]: mother of [[Reuben|Reuben]] 
 - [[books/Genesis/Genesis 29#^33|Genesis 29:33]]: mother of [[Simeon|Simeon]] 
 - [[books/Genesis/Genesis 29#^34|Genesis 29:34]]: mother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 29#^35|Genesis 29:35]]: mother of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: mother of [[Issachar|Issachar]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: mother of [[Zebulun|Zebulun]] 
 - [[books/Genesis/Genesis 30#^21|Genesis 30:21]]: mother of [[Dinah|Dinah]] 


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