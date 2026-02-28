---
type: person
person_id: Manasseh_1
---
# Manasseh 

## Tribe
Manasseh


## Relationships
 - [[books/Genesis/Genesis 41#^51|Genesis 41:51]]: son of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 41#^51|Genesis 41:51]]: son of [[Asenath|Asenath]] 
 - [[books/Genesis/Genesis 50#^23|Genesis 50:23]]: father of [[Machir|Machir]] 
 - [[books/Numbers/Numbers 1#^10|Numbers 1:10]]: ancestor of [[Pedahzur|Pedahzur]] 
 - [[books/Numbers/Numbers 13#^11|Numbers 13:11]]: ancestor of [[Susi|Susi]] 
 - [[books/Numbers/Numbers 32#^41|Numbers 32:41]]: ancestor of [[Jair|Jair]] 
 - [[books/Numbers/Numbers 34#^23|Numbers 34:23]]: ancestor of [[Ephod|Ephod]] 
 - [[books/1 Kings/1 Kings 4#^13|1 Kings 4:13]]: descendant of [[Ben-geber|Ben-geber]] 
 - [[books/1 Chronicles/1 Chronicles 5#^24|1 Chronicles 5:24]]: ancestor of [[Epher_3|Epher]] 
 - [[books/1 Chronicles/1 Chronicles 5#^24|1 Chronicles 5:24]]: ancestor of [[Ishi_3|Ishi]] 
 - [[books/1 Chronicles/1 Chronicles 5#^24|1 Chronicles 5:24]]: ancestor of [[Eliel|Eliel]] 
 - [[books/1 Chronicles/1 Chronicles 5#^24|1 Chronicles 5:24]]: ancestor of [[Azriel|Azriel]] 
 - [[books/1 Chronicles/1 Chronicles 5#^24|1 Chronicles 5:24]]: ancestor of [[Jeremiah_2|Jeremiah]] 
 - [[books/1 Chronicles/1 Chronicles 5#^24|1 Chronicles 5:24]]: ancestor of [[Hodaviah_2|Hodaviah]] 
 - [[books/1 Chronicles/1 Chronicles 5#^24|1 Chronicles 5:24]]: ancestor of [[Jahdiel|Jahdiel]] 
 - [[books/1 Chronicles/1 Chronicles 7#^14|1 Chronicles 7:14]]: father of [[Asriel_2|Asriel]] 
 - [[books/1 Chronicles/1 Chronicles 12#^20|1 Chronicles 12:20]]: ancestor of [[Adnah|Adnah]] 
 - [[books/1 Chronicles/1 Chronicles 12#^20|1 Chronicles 12:20]]: ancestor of [[Jozabad_2|Jozabad]] 
 - [[books/1 Chronicles/1 Chronicles 12#^20|1 Chronicles 12:20]]: ancestor of [[Jediael_2|Jediael]] 
 - [[books/1 Chronicles/1 Chronicles 12#^20|1 Chronicles 12:20]]: ancestor of [[Michael_6|Michael]] 
 - [[books/1 Chronicles/1 Chronicles 12#^20|1 Chronicles 12:20]]: ancestor of [[Jozabad_3|Jozabad]] 
 - [[books/1 Chronicles/1 Chronicles 12#^20|1 Chronicles 12:20]]: ancestor of [[Elihu_2|Elihu]] 
 - [[books/1 Chronicles/1 Chronicles 12#^20|1 Chronicles 12:20]]: ancestor of [[Zillethai_2|Zillethai]] 
 - [[books/1 Chronicles/1 Chronicles 27#^20|1 Chronicles 27:20]]: ancestor of [[Pedaiah_3|Pedaiah]] 
 - [[books/1 Chronicles/1 Chronicles 27#^21|1 Chronicles 27:21]]: ancestor of [[Zechariah_8|Zechariah]] 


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