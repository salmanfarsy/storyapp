import { getChapter } from "./getChapter";

const ChapterList = () =>{
const {text, totalChapters} = getChapter(0, 0, 0);
const chapterList = [];
  for (let i = 0; i < totalChapters; i++) { 
    chapterList.push(<li>{i+1}</li>)

}
return(
    <div>
      <ul>
        {chapterList}
      </ul>
    </div>
)

}

export default chapterList