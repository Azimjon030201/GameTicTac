const btnRestart = document.getElementById('restart')
btnRestart.addEventListener('click', function(){
    window.location.reload();
})
let blocks = [];
for (let index = 1; index <= 9; index++) {
    blocks.push(document.getElementById(`block${index}`))
    
}
function init(){
    for (let index = 0; index < blocks.length; index++) {
        //add class empty
        blocks[index].classList.add('empty');
        //add text "0"
        blocks[index].textContent = "0";
    
        
    }
}
init();

const playground = document.getElementById("playground");
const firstPlayer = 'green';
const secondPlayer = 'red';
let currentPlayer = firstPlayer;

//toggle player function
function togglePlayer(currentPlayer) {
    if (currentPlayer === firstPlayer) {
        currentPlayer = secondPlayer;
    }else{
        currentPlayer = firstPlayer;
    }
    return currentPlayer;
}

function OnClick(block) {
       
    if(currentPlayer === firstPlayer){
        block.classList.remove('empty');
        block.classList.add('firstPlayer');
        
    }else{
        block.classList.remove('empty');
        block.classList.add('secondPlayer');
    }
    block.textContent = "1";

    currentPlayer = togglePlayer(currentPlayer);

    
}

function Scan(currentPlayer){
    if(currentPlayer === firstPlayer){
        for (let index = 0; index < blocks.length; index++) {
            if(blocks[index].classList.contains('firstPlayer')){
                if(blocks[index].textContent==="3"){
                    blocks[index].textContent="0";
                    blocks[index].classList.remove('firstPlayer');
                    blocks[index].classList.add('empty');
                    
                }
                if(blocks[index].textContent==="2"){
                    blocks[index].textContent="3";
                }
                if(blocks[index].textContent==="1"){
                    blocks[index].textContent="2";
                }
            }
            
        }
    }else{
        for (let index = 0; index < blocks.length; index++) {
            if(blocks[index].classList.contains('secondPlayer')){
                if(blocks[index].textContent==="3"){
                    blocks[index].textContent="0";
                    blocks[index].classList.remove('secondPlayer');
                    blocks[index].classList.add('empty');
                    
                }
                if(blocks[index].textContent==="2"){
                    blocks[index].textContent="3";
                }
                if(blocks[index].textContent==="1"){
                    blocks[index].textContent="2";
                }
            }
            
        }
    }
}
function Winner() {
    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // horizontal wins
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // vertical wins
        [0, 4, 8], [2, 4, 6] // diagonal wins
    ];

    for (let i = 0; i < winningCombinations.length; i++) {
        const combination = winningCombinations[i];
        if (blocks[combination[0]].classList.contains('firstPlayer') &&
            blocks[combination[1]].classList.contains('firstPlayer') &&
            blocks[combination[2]].classList.contains('firstPlayer')) {
            alert("Player 1 wins (GREEN)");
            return;
        }
        if (blocks[combination[0]].classList.contains('secondPlayer') &&
            blocks[combination[1]].classList.contains('secondPlayer') &&
            blocks[combination[2]].classList.contains('secondPlayer')) {
            alert("Player 2 wins (RED)");
            return;
        }
    }
    
}

for (let index = 0; index < blocks.length; index++) {
    blocks[index].addEventListener('click', function() {
        if(blocks[index].classList.contains('empty')){
            Scan(currentPlayer);
            OnClick(blocks[index]);
            Winner();
        }
        
    })
}





//logika --> 1-skaner qilinadi 2-click qilinadi 3-win tekshiriladi 4-toggle qilinadi
/*
    Scan shartlari va vazifasi:
        1. har clickdan oldin bo'lishi
        2. har toggledan keyin bo'lishi
        3. alohida ishlashi kerak
        4. faqat berilgan o'yinchini katagini 1taga oshiradi
    OnClick shartlari va vazifasi:
        1. skanerdan keyin bajariladi
        2. o'yinchiga mos ravishda katakni bo'yaydi
    Winner shartlari va vazifasi:
        1.faqat berilgan o'yinchini tekshiradi
        2. o'yinchi yutganmi yo'qmi aniqlaydi
        3. agar yutgan bo'lsa xabar beradi
    togglePlayer shartlari va vaazifasi:
        1. har klikdan keyin bajariladi
        2. joriy o'yinchini boshqasiga almashtiradi

*/ 
