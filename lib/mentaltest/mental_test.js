/*--------------------------測驗開始-----------------------*/
var testsheetI=document.getElementById("initial");
var testsheetE=document.getElementById("exam");
var buttonStart=document.getElementById("bustart");
function switchPatternI ()
{
	testsheetI.style.display='none';
	testsheetE.style.display='block';
	
}

buttonStart.addEventListener('click',switchPatternI,false);



/*-------------------------測驗中----------------------*/

var  i;//每頁的問題儲存在一個變數
var saveClickA = [];//每點擊一次就儲存在空的陣列裡
var saveClickB = [];
var saveClickC = [];

var ending=document.getElementById("final");
var scoreA = document.getElementById("score1");
var scoreB =document.getElementById("score2");
var scoreC =document.getElementById("score3");
var countA=-1;//saveclick的索引值
var countB=-1;//saveclick的索引值
var countC=-1;//saveclick的索引值

var resultA,resultB,resultC;
var reset=0;


function clickCounterA() //每頁點擊按鈕紀錄永遠為一次
{
		countA++;	
		
		saveClickA[countA]=1;
		
		
}

function clickCounterB() //每頁點擊按鈕紀錄永遠為一次
{
		countB++;
		saveClickB[countB]=1;
		
}

function clickCounterC() //每頁點擊按鈕紀錄永遠為一次
{
		countC++;
		saveClickC[countC]=1;
		
}
/*--------------------製作分數計算------------------------------------------*/
function showResultA()
{
	var j;
	var total=0;
	for( j=0;j<saveClickA.length;j++)
	{
		total=total+saveClickA[j];
	}
	return total;
	
}



function showResultB()
{
	var j;
	var total=0;
	for( j=0;j<saveClickB.length;j++)
	{
		total=total+saveClickB[j];
	}
	return total;
	
}

function showResultC()
{
	var j;
	var total=0;
	for( j=0;j<saveClickC.length;j++)
	{
		total=total+saveClickC[j];
	}
	return total;
	
}
/*-------------------------------------------------------------------------*/

/*------------------------------------------呼叫圖表--------------------------*/



/*--------------------------------------------------------------*/
var buttonA=document.getElementById("bu1");
var buttonB=document.getElementById("bu2");
var buttonC=document.getElementById("bu3");


buttonA.addEventListener('click',clickCounterA,false);
buttonB.addEventListener('click',clickCounterB,false);
buttonC.addEventListener('click',clickCounterC,false);


buttonA.addEventListener('click',nextPage,false);
buttonB.addEventListener('click',nextPage,false);
buttonC.addEventListener('click',nextPage,false);







function nextPage()//點擊後跳至下一頁
{
		i=document.getElementById("question");
	
		if(i.innerHTML=="當你想要放鬆,你會選擇:")//問題二
		{
			
			document.getElementById("question").innerHTML="你喜歡:";
			buttonB.style.display='none';
			buttonC.style.display='block';
			
			buttonA.innerHTML="我喜歡讓大腦完全地放空";
			buttonC.innerHTML="我喜歡在外走走跟人閒聊";
		
		}
		
		else if(i.innerHTML=="你喜歡:")//問題三
		{
			
			document.getElementById("question").innerHTML="如果你有兩或三天的假期,你會如何安排?";
			buttonA.style.display='none';
			buttonB.style.display='block';
			
			buttonB.innerHTML="去海島潛水,探索海底世界";
			buttonC.innerHTML="背起背包到其他城市走走";
		
		}
	
		else if(i.innerHTML=="如果你有兩或三天的假期,你會如何安排?")//問題四
		{
			
			document.getElementById("question").innerHTML="你會更喜歡:";
			buttonA.style.display='block';
			buttonB.style.display='none';
			
			buttonA.innerHTML="在家讀上幾本好書,喝咖啡享受悠閒時光";
			buttonC.innerHTML="去一個異國城市體驗當地的風土民情";
		
		}
	
		else if(i.innerHTML=="你會更喜歡:")//問題五
		{
			
			document.getElementById("question").innerHTML="你偏好哪一種活動?";
			buttonA.style.display='none';
			buttonB.style.display='block';
			
			buttonB.innerHTML="暢快的運動";
			buttonC.innerHTML="輕鬆的旅遊";
		
		}
	
		else if(i.innerHTML=="你偏好哪一種活動?")//問題六
		{
			
			document.getElementById("question").innerHTML="你的理想週末是:";
			buttonA.style.display='block';
			buttonC.style.display='none';
			
			buttonA.innerHTML="在家躺在床上與朋友組隊打電動";
			buttonB.innerHTML="參加一場馬拉松,挑戰自我";
		
		}
	
		else if(i.innerHTML=="你的理想週末是:")//問題七
		{
			
			document.getElementById("question").innerHTML="下列敘述符合你的特質?";
			buttonC.style.display='block';
			
			buttonA.innerHTML="我喜歡在熟悉的環境裡悠哉的放鬆";
			buttonB.innerHTML="腎上腺素的分泌讓我充滿精力";
			buttonC.innerHTML="學習新鮮的事物令我感到愉快";
		
		}
	
		else if(i.innerHTML=="下列敘述符合你的特質?")
		{
			var resultA=showResultA();
			var resultB=showResultB();
			var resultC=showResultC();
			testsheetE.style.display='none';
			
			
			ending.style.display='block';
			
			scoreA.innerHTML=resultA;
			scoreB.innerHTML=resultB;
			scoreC.innerHTML=resultC;
			
			
		}
	
		
 }
/*-----------------------------------測驗結束---------------------------------------*/
var buttonR=document.getElementById("again");

function reTest()
{
	/*endingChart.style.display='none';
	testsheetE.style.display='block';
	
	document.getElementById("question").innerHTML="當你想要放鬆,你會選擇";
	buttonA.style.display='block';
	buttonB.style.display='block';
			
	buttonA.innerHTML="在家做美食";
	buttonB.innerHTML="去登山露營";*/
	
	countA=-1;
	countB=-1;
	countC=-1;
	
	saveClickA=[];
	saveClickB=[];
	saveClickC=[];
	
	resultA=0;
	resultB=0;
	resultC=0;
	
	
	window.location.reload();
}
buttonR.addEventListener('click',reTest,false);







	


	
	
	
	
	
	
	
	
	
	
	
	
	
		
	
