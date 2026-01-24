class knightTravailis{
    board=[];
    path=[];
    pLength=-1
    stopPath=[]
    constructor(Tx,Ty){
      for (let i = 0; i < 8; i++){ 
    const row = [];
    for (let j = 0; j < 8; j++) 
      row.push(false);
    this.board.push(row);
        }
        this.stopPath=[Tx,Ty]
    }
    allPaths(x,y){
        return [[x-2,y-1],[x-2,y+1],[x+1,y-2],[x-1,y-2],
    [x+2,y-1],[x+2,y+1],[x+1,y+2],[x-1,y+2]]
    }
    findPath(que,x,y){
        if(this.board[x][y])
            return;
        if(this.pLength!=-1 && que.length>this.pLength)//made extra moves and still never reached
            return;
        // console.log("visiting node",[x,y],"with previous visits",que)
        this.board[x][y]=true;
        let paths=this.allPaths(x,y)
        let nextVisit=[]
        for(let path of paths){
            if(path[0] >= 0 && path[0]<8 && path[1]>=0 && path[1]<8)//valid path
                {
                    if(path[0]==this.stopPath[0] && path[1]==this.stopPath[1] )
                    {
                        console.log("Found destination","took ",que.length," steps to reach")
                        console.log(que)
                        if(this.pLength==-1 || this.pLength>que.length){
                            this.path=que
                            this.pLength=que.length
                        }
                    }
                    else
                    nextVisit.push(path)
                }
        }
        
        for(let node of nextVisit)
            this.findPath([...que,node],node[0],node[1])
        this.board[x][y]=false
    }
}


const startPositionX=document.querySelector("#startPositionX");
const startPositionY=document.querySelector("#startPositionY");
const endPositionX=document.querySelector("#endPositionX");
const endPositionY=document.querySelector("#endPositionY");
const calcButton=document.querySelector("#runCalc")
let obj;
calcButton.addEventListener("click",()=>{
let inputs=[startPositionX,startPositionY,endPositionX,endPositionY]
for(let input of inputs)
    if(!input.checkValidity()){
        input.reportValidity();
        input.focus();
        return;
    }
    let solution=new knightTravailis(parseInt(endPositionX.value),parseInt(endPositionY.value));
    let arr=[]
    solution.findPath(arr,parseInt(startPositionX.value),parseInt(startPositionY.value))
    obj=solution
    // console.log(obj.path)
    obj.path=[[parseInt(startPositionX.value),parseInt(startPositionY.value)],...obj.path,[parseInt(endPositionX.value),parseInt(endPositionY.value)]]
    y()

})

let chessBoard=document.querySelector("#chess-board")
for(let i=0;i<8;i++){
    let row=document.createElement("div")
    row.classList.add("row")
    for(let j=0;j<8;j++){
        let tile=document.createElement("div")
        tile.classList.add("cell")
        row.appendChild(tile)
    }
    chessBoard.appendChild(row);
}
let i=0
const f=()=>{
 if(++i<obj.path.length)
 {
    // console.log(obj.path[i])
    chessBoard.childNodes[obj.path[i-1][0]].childNodes[obj.path[i-1][1]].textContent="visited"
    chessBoard.childNodes[obj.path[i][0]].childNodes[obj.path[i][1]].textContent="here"
    setTimeout(f, (1500));
 }
}
// console.log([])

const y=()=>setTimeout(()=>{
    if (obj.path.length ==0)
    console.log("No path")
    else{
        console.log(obj.path[0])
    chessBoard.childNodes[obj.path[i][0]].childNodes[obj.path[i][1]].textContent="here"
    f()
    }
},500)