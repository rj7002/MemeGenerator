import React from "react"
export default function App() {
    const [meme, setMeme] = React.useState(
        {
            topText: "One does not simply",
            botText: "Walk into Mordor",
            imageUrl: "http://i.imgflip.com/1bij.jpg"
        }
    )
    // const [toptext,settoptext] = React.useState("One does not simply")
    // const [bottext,setbottext] = React.useState("Walk into Mordor")
    // const [imageUrl, setImageUrl] = React.useState("http://i.imgflip.com/1bij.jpg")
    const [memeArray,setmemeArray] = React.useState([])
    React.useEffect(()=> {
        fetch("https://api.imgflip.com/get_memes")
        .then(res=>res.json())
    .then(data =>setmemeArray(data.data.memes))
    
    },[])
    function getRandomInteger(min, max) {
        min = Math.ceil(min); // Ensure min is rounded up
        max = Math.floor(max); // Ensure max is rounded down
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }
    function generateMeme() {
        let num = getRandomInteger(0,99)
        setMeme(prevMeme => ({...prevMeme,imageUrl: memeArray[num].url}))
    }
    

    return (
        <>  
            <div id="labelDiv">
                <label htmlFor="text1">Top Text</label>
                <label htmlFor="text2">Bottom Text</label>
            </div>
            <div id="textDiv">
            <input type="text" name="text1" id="text1" placeholder="One does not simply" onChange={e => setMeme(prevMeme => ({...prevMeme,topText: e.target.value}))}/>
            <input type="text" name="text2" id="text2" placeholder="Walk into Mordor" onChange={e => setMeme(prevMeme => ({...prevMeme,botText: e.target.value}))}/>
            </div>
            <div id="buttonDiv">
                <button id="memeButton" onClick={generateMeme}>Get a new meme image</button>
            </div>
            <div className="meme">
                <img src={meme.imageUrl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.botText}</span>
            </div>
        </>
    )
}