---
type: person
person_id: Ephraim_1
---
# Ephraim 

## Tribe
Ephraim


## Relationships
 - [[books/Genesis/Genesis 45#^52|Genesis 45:52]]: son of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 45#^52|Genesis 45:52]]: son of [[Asenath|Asenath]] 
 - [[books/Numbers/Numbers 1#^10|Numbers 1:10]]: ancestor of [[Ammihud|Ammihud]] 
 - [[books/Numbers/Numbers 13#^8|Numbers 13:8]]: ancestor of [[Nun|Nun]] 
 - [[books/Numbers/Numbers 26#^35|Numbers 26:35]]: father of [[Shuthelah|Shuthelah]] 
 - [[books/Numbers/Numbers 26#^35|Numbers 26:35]]: father of [[Becher_2|Becher]] 
 - [[books/Numbers/Numbers 26#^35|Numbers 26:35]]: father of [[Tahan|Tahan]] 
 - [[books/Numbers/Numbers 34#^24|Numbers 34:24]]: ancestor of [[Shiphtan|Shiphtan]] 
 - [[books/1 Kings/1 Kings 11#^26|1 Kings 11:26]]: ancestor of [[Nebat|Nebat]] 
 - [[books/1 Chronicles/1 Chronicles 7#^20|1 Chronicles 7:20]]: father of [[Tahath_2|Tahath]] 
 - [[books/1 Chronicles/1 Chronicles 7#^21|1 Chronicles 7:21]]: father of [[Zabad_2|Zabad]] 
 - [[books/1 Chronicles/1 Chronicles 7#^21|1 Chronicles 7:21]]: father of [[Ezer_3|Ezer]] 
 - [[books/1 Chronicles/1 Chronicles 7#^21|1 Chronicles 7:21]]: father of [[Elead|Elead]] 
 - [[books/1 Chronicles/1 Chronicles 7#^23|1 Chronicles 7:23]]: father of [[Beriah_2|Beriah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^24|1 Chronicles 7:24]]: father of [[Sheerah|Sheerah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^25|1 Chronicles 7:25]]: father of [[Rephah|Rephah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^25|1 Chronicles 7:25]]: father of [[Resheph|Resheph]] 
 - [[books/1 Chronicles/1 Chronicles 7#^25|1 Chronicles 7:25]]: father of [[Telah|Telah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^26|1 Chronicles 7:26]]: father of [[Ladan|Ladan]] 
 - [[books/1 Chronicles/1 Chronicles 7#^26|1 Chronicles 7:26]]: father of [[Ammihud|Ammihud]] 
 - [[books/1 Chronicles/1 Chronicles 27#^10|1 Chronicles 27:10]]: ancestor of [[Heldai|Heldai]] 
 - [[books/1 Chronicles/1 Chronicles 27#^14|1 Chronicles 27:14]]: descendant of [[Benaiah_2|Benaiah]] 
 - [[books/1 Chronicles/1 Chronicles 27#^20|1 Chronicles 27:20]]: ancestor of [[Azaziah_2|Azaziah]] 
 - [[books/2 Chronicles/2 Chronicles 28#^7|2 Chronicles 28:7]]: ancestor of [[Zichri_10|Zichri]] 
 - [[books/2 Chronicles/2 Chronicles 28#^12|2 Chronicles 28:12]]: ancestor of [[Johanan_9|Johanan]] 
 - [[books/2 Chronicles/2 Chronicles 28#^12|2 Chronicles 28:12]]: ancestor of [[Meshillemoth|Meshillemoth]] 
 - [[books/2 Chronicles/2 Chronicles 28#^12|2 Chronicles 28:12]]: ancestor of [[Shallum_8|Shallum]] 
 - [[books/2 Chronicles/2 Chronicles 28#^12|2 Chronicles 28:12]]: ancestor of [[Hadlai|Hadlai]] 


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