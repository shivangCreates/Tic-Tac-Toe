var turn =1;
        var gamestatus=[0,0,0,0,0,0,0,0,0];
        var winPosition=[[0,1,2],
                          [3,4,5],
                        [6,7,8],

                        [0,3,6],[1,4,7],[2,5,8],[2,4,6],[0,4,8]
                    ];
        var alltd=document.querySelectorAll("td");
        alltd.forEach((td,index) => {
            td.onclick=function (){
                tap(this,index);
            }
        });
        function tap(td,index){
            if(totaltime==0){
                hint.innerHTML="Time UP !!!!!";
                return false;
            }
            if(totaltime==60){
                 Timer();
            }
            if(turn==1 && gamestatus[index]==0){
                td.innerHTML="x";
                gamestatus[index]=1;
                turn=2;
            }else if(turn==2 && gamestatus[index]==0){
                td.innerHTML="o";
                gamestatus[index]=2;
                turn=1;
            }
            checkwinner();
        }
        function checkwinner(){
            var winner=0;
            for(var pos of winPosition){
                if(gamestatus[pos[0]]==gamestatus[pos[1]] && gamestatus[pos[1]]==gamestatus[pos[2]] && gamestatus[pos[0]]!=0){
                    winner=gamestatus[pos[0]];
                    turn=0
                }
            }
            if(winner==1){
                hint.innerHTML="X Player won"
                const msg=new SpeechSynthesisUtterance("x Player won");
                window.speechSynthesis.speak(msg);
            }else if(winner==2){
                hint.innerHTML="O Player won"
                const msg=new SpeechSynthesisUtterance("o Player won");
                window.speechSynthesis.speak(msg);
            }
            if(winner==0 && !gamestatus.includes(0)){
                hint.innerHTML="Game Draw😎"
                const msg=new SpeechSynthesisUtterance("Game Draw😎");
                window.speechSynthesis.speak(msg);
            }
        }
        var totaltime=60;
        function Timer(){
            totaltime--;
            var m=totaltime/60;
            m=parseInt(m);
            var s=totaltime%60;
            time.innerHTML=m+ ":" + s;
            if(totaltime>0 && turn>0){
                setTimeout(()=>{
                    Timer();
                },1000);
            }
            
        }
        if((gamestatus[pos[0]]==gamestatus[pos[1]] && gamestatus[pos[1]]==gamestatus[pos[2]] && gamestatus[pos[0]]!=0) &&  (winner==0 && !gamestatus.includes(0))){
            time.innerHTML="Times UP !!";
        }
