document.addEventListener("DOMContentLoaded",()=>{


    const envelopeWrapper=document.querySelector(".envelope-wrapper");
    const openBtn=document.getElementById("open-btn");
    
    const overlay=document.getElementById("envelope-overlay");
    
    const mainStage=document.getElementById("main-stage");
    
    const collageArea=document.getElementById("collage-area");
    
    const bgMusic=document.getElementById("bg-music");
    
    const musicSource=document.getElementById("music-source");
    
    const playMusic=document.getElementById("play-music");
    
    const finalScreen=document.getElementById("final-screen");
    
    const popContainer=document.getElementById("popping-words-container");
    
    
    let hasOpened=false;
    
    
    
    // =====================
    // MUSIC CHANGE FUNCTION
    // =====================
    
    
    function changeSong(song){
    
        bgMusic.pause();
    
        musicSource.src=song;
    
        bgMusic.load();
    
        bgMusic.play()
        .catch(error=>{
            console.log(error);
        });
    
    }
    
    
    
    // FIRST SONG BUTTON
    
    if(playMusic){
    
    playMusic.addEventListener("click",(e)=>{
    
        e.stopPropagation();
    
        changeSong("seeley-seeley.mp3");
    
    });
    
    }
    
    
    
    // =====================
    // PHOTOS
    // =====================
    
    
    const images=[];
    
    
    for(let i=1;i<=24;i++){
    
        images.push(`Images/img${i}.jpeg`);
    
    }
    
    
    
    // =====================
    // HEART POSITIONS
    // =====================
    
    
    const heartPositions=[
    
    {left:"50%",top:"25%",rot:-5},
    {left:"35%",top:"15%",rot:-15},
    {left:"20%",top:"20%",rot:-25},
    {left:"12%",top:"35%",rot:-10},
    {left:"20%",top:"55%",rot:10},
    {left:"35%",top:"75%",rot:5},
    {left:"50%",top:"90%",rot:0},
    {left:"65%",top:"75%",rot:-5},
    {left:"80%",top:"55%",rot:-10},
    {left:"88%",top:"35%",rot:10},
    {left:"80%",top:"20%",rot:25},
    {left:"65%",top:"15%",rot:15},
    {left:"50%",top:"40%",rot:8},
    {left:"35%",top:"35%",rot:-12},
    {left:"65%",top:"35%",rot:12},
    {left:"28%",top:"45%",rot:-5},
    {left:"72%",top:"45%",rot:5},
    {left:"40%",top:"55%",rot:-18},
    {left:"60%",top:"55%",rot:18},
    {left:"50%",top:"70%",rot:-4},
    {left:"50%",top:"55%",rot:7},
    {left:"25%",top:"30%",rot:15},
    {left:"75%",top:"30%",rot:-15},
    {left:"42%",top:"25%",rot:-8}
    
    ];
    
    
    
    
    
    // =====================
    // QUOTES
    // =====================
    
    
    const quotes=[
    
    {
    text:"Today the world celebrates the most beautiful person I know ❤️",
    bold:false,
    pos:{left:"12%",top:"10%"}
    },
    
    {
    text:"Your smile is my favorite thing in this world.",
    bold:false,
    pos:{left:"88%",top:"10%"}
    },
    
    {
    text:"Thank you for filling my life with happiness.",
    bold:false,
    pos:{left:"12%",top:"50%"}
    },
    
    {
    text:"Every memory with you is a treasure.",
    bold:false,
    pos:{left:"88%",top:"50%"}
    },
    
    {
    text:"May all your dreams come true this year.",
    bold:false,
    pos:{left:"15%",top:"80%"}
    },
    
    {
    text:"I will always be there cheering for you.",
    bold:false,
    pos:{left:"85%",top:"80%"}
    },
    
    {
    text:"HAPPY BIRTHDAY MY LOVE ❤️",
    bold:true,
    pos:{left:"50%",top:"5%"}
    }
    
    ];
    
    
    
    
    
    // =====================
    // FLOAT WORDS
    // =====================
    
    
    const smallWords=[
    
    "Happy Birthday 🎂",
    "My Love ❤️",
    "Pondatiii",
    "Beautiful",
    "Princess 👑",
    "Smile 😊",
    "Cutie",
    "My World",
    "Forever Mine",
    "Love You",
    "Cake 🎂",
    "Candles 🕯️",
    "Birthday Girl",
    "Queen",
    "Sweetheart",
    "Forever",
    "Happiness",
    "Special Day"
    
    ];
    
    
    
    
    
    // =====================
    // OPEN ENVELOPE
    // =====================
    
    
    function openEnvelope(){
    
    
    if(hasOpened)
    return;
    
    
    hasOpened=true;
    
    
    // change song after opening
    
    
    
    
    envelopeWrapper.classList.add("open-env");


    // wait 2 seconds
    setTimeout(()=>{


        // start song after 2 seconds
        changeSong("memories-song.mp3");


    },2000);
    
    
    
    setTimeout(()=>{
    
    
    overlay.classList.add("fade-out-intro");
    
    
    mainStage.classList.remove("hidden");
    
    
    buildHeart();
    
    
    startPoppingWords();
    
    
    
    },2500);
    
    
    }
    
    
    function checkPassword(){

        let pass=document.getElementById("password").value;
    
    
        if(pass==="ammuu123"){
    
            document.getElementById("lock-screen").style.display="none";
    
        }
        else{
    
            alert("Wrong password ❤️");
    
        }
    
    }
    
    
    openBtn.addEventListener(
    "click",
    openEnvelope
    );
    
    
    
    envelopeWrapper.addEventListener(
    "click",
    openEnvelope
    );
    
    
    
    
    
    // =====================
    // BUILD HEART
    // =====================
    
    
    function buildHeart(){
    
    
    let index=0;
    
    
    let timer=setInterval(()=>{
    
    
    if(index>=images.length){
    
    
    clearInterval(timer);
    
    
    setTimeout(
    revealQuotes,
    1000
    );
    
    
    return;
    
    
    }
    
    
    
    createPhotoElement(
    images[index],
    heartPositions[index],
    index
    );
    
    
    
    index++;
    
    
    },400);
    
    
    }
    
    
    
    
    
    
    function createPhotoElement(src,pos,index){
    
    
    const div=document.createElement("div");
    
    
    div.className="heart-photo";
    
    
    div.style.zIndex=index;
    
    
    
    const img=document.createElement("img");
    
    
    img.src=src;
    
    
    div.appendChild(img);
    
    
    
    div.style.left=pos.left;
    
    div.style.top=pos.top;
    
    
    
    div.style.transform=
    `translate(-50%,-50%) rotate(${pos.rot}deg)`;
    
    
    
    collageArea.appendChild(div);
    
    
    
    setTimeout(()=>{
    
    div.style.opacity=1;
    
    },50);
    
    
    }
    
    
    
    
    
    
    // =====================
    // QUOTES DISPLAY
    // =====================
    
    
    function revealQuotes(){
    
    
    let i=0;
    
    
    let timer=setInterval(()=>{
    
    
    if(i>=quotes.length){
    
    
    clearInterval(timer);
    
    
    
    setTimeout(()=>{
    
    
    finalScreen.classList.add(
    "open-screen"
    );
    
    
    // final song
    
    changeSong("happy-birthday.mp3");
    
    
    },6000);
    
    
    
    return;
    
    
    }
    
    
    
    createQuoteElement(
    quotes[i]
    );
    
    
    
    i++;
    
    
    
    },1000);
    
    
    
    }
    
    
    
    
    
    
    
    function createQuoteElement(data){
    
    
    const div=document.createElement("div");
    
    
    div.className="quote-text";
    
    
    
    div.innerText=data.text;
    
    
    
    div.style.position="absolute";
    
    
    div.style.left=data.pos.left;
    
    
    div.style.top=data.pos.top;
    
    
    div.style.color="#a35d5d";
    
    
    div.style.fontFamily=
    "'Playfair Display',serif";
    
    
    
    div.style.fontSize=
    data.bold?"2rem":"1.2rem";
    
    
    
    div.style.textAlign="center";
    
    
    div.style.transform=
    "translate(-50%,-50%)";
    
    
    
    collageArea.appendChild(div);
    
    
    
    setTimeout(()=>{
    
    div.style.opacity=1;
    
    },100);
    
    
    
    }
    
    
    
    
    
    
    
    // =====================
    // FLOATING WORDS
    // =====================
    
    
    function startPoppingWords(){
    
    
    setInterval(()=>{
    
    
    let span=document.createElement("span");
    
    
    span.className="popping-word";
    
    
    span.innerText=
    smallWords[
    Math.floor(
    Math.random()*smallWords.length
    )
    ];
    
    
    
    span.style.left=
    Math.random()*90+"%";
    
    
    
    span.style.top=
    Math.random()*90+"%";
    
    
    
    span.style.fontSize=
    (1+Math.random())+"rem";
    
    
    
    popContainer.appendChild(span);
    
    
    
    setTimeout(()=>{
    
    span.remove();
    
    },4000);
    
    
    
    },700);
    
    
    
    }
    
    
    
    });
