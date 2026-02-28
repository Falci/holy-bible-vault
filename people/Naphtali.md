---
type: person
person_id: Naphtali_1
---
# Naphtali 

## Tribe
Naphtali


## Relationships
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: son of [[Jacob|Jacob]] 
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: son of [[Bilhah|Bilhah]] 
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: half-brother of [[Reuben|Reuben]] 
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: half-brother of [[Simeon|Simeon]] 
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: half-brother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: half-brother of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: brother of [[Dan|Dan]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Gad|Gad]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Asher|Asher]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: half-brother of [[Issachar|Issachar]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: half-brother of [[Zebulun|Zebulun]] 
 - [[books/Genesis/Genesis 30#^21|Genesis 30:21]]: half-brother of [[Dinah|Dinah]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 35#^17|Genesis 35:17]]: half-brother of [[Benjamin|Benjamin]] 
 - [[books/Genesis/Genesis 46#^24|Genesis 46:24]]: father of [[Jahzeel|Jahzeel]] 
 - [[books/Genesis/Genesis 46#^24|Genesis 46:24]]: father of [[Guni|Guni]] 
 - [[books/Genesis/Genesis 46#^24|Genesis 46:24]]: father of [[Jezer|Jezer]] 
 - [[books/Genesis/Genesis 46#^24|Genesis 46:24]]: father of [[Shillem|Shillem]] 
 - [[books/Numbers/Numbers 1#^15|Numbers 1:15]]: ancestor of [[Enan|Enan]] 
 - [[books/Numbers/Numbers 13#^14|Numbers 13:14]]: ancestor of [[Vophsi|Vophsi]] 
 - [[books/Numbers/Numbers 34#^28|Numbers 34:28]]: ancestor of [[Ammihud_3|Ammihud]] 
 - [[books/1 Kings/1 Kings 7#^14|1 Kings 7:14]]: ancestor of [[Hiram_2|Hiram]] 
 - [[books/1 Chronicles/1 Chronicles 27#^19|1 Chronicles 27:19]]: ancestor of [[Azriel_2|Azriel]] 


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