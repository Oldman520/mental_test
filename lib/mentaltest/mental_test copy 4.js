/*--------------------------測驗開始-----------------------*/
const buttonStart=document.getElementById("bustart");
//把測驗中以及測驗結束的畫面隱藏起來
const viewHidden=document.querySelectorAll(".view")
viewHidden[1].style.display="none";
 page1Ani();

//跳至下一個畫面，把測驗中的畫面開啟
buttonStart.addEventListener('click',()=>{
	secondPage();
	//問題的初始化
	renderQuestion();
	quesFadeIn()
	btnInitial();
	buttonSlide();
	colorChange();
	answerRecord();	
},false);
/*------------------轉場動畫---------------- */
// 入場淡入動畫
function page1Ani(){
	// 選取元素然後分別帶入類別樣式以達成淡入的效果
	$(".view-ani").addClass("show");
	$(".text-ani-1").addClass("show");
	$(".text-ani-2").addClass("show");
	$(".text-ani-3").addClass("show");
	$(".text-ani-4").addClass("show");
	$(".img-ani").addClass("show");
	setTimeout(function(){
		$(".btn-ani").slideDown(1000)
	},3000)
}
//問題淡入動畫
function quesFadeIn(){
	$("#question").css("display","none");
	$("#question").fadeIn(1500);
}
//選項滑入動畫
function buttonSlide(){
	console.log($(".option"))
	btnSlide=document.querySelectorAll(".option")
	btnSlide.forEach((item)=>{
		if(item.getAttribute("datanum")!=quesNumber){
			item.classList.remove("btnSlide");
		}
		if(item.getAttribute("datanum")==quesNumber){
			item.classList.add("btnSlide");
			$(".btnSlide").attr("style","position:relative; left:-150%;")
			$(".btnSlide").animate({left:"0"},300);
		}
	})

}
/*-------------------------測驗中----------------------*/
//將答案組成陣列(每個按鈕所呈現的答案為一組陣列)
 let answer=[
	[//宅宅類
		"在家做美食",
		"我喜歡讓大腦完全地放空",
		"",
		"在家讀上幾本好書,喝咖啡享受悠閒時光",
		"",
		"在家躺在床上與朋友組隊打電動",
		"我喜歡在熟悉的環境裡悠哉的放鬆"
		],
		[//運動類
			"",
			"我喜歡在外走走跟人閒聊",
			"去海島潛水,探索海底世界",
			"",
			"暢快的運動",
			"參加一場馬拉松,挑戰自我",
			"腎上腺素的分泌讓我充滿精力"
		],
		[//旅遊類
			"去登山露營",
			"",
			"背起背包到其他城市走走",
			"去一個異國城市體驗當地的風土民情",
			"輕鬆的旅遊",
			"",
			"學習新鮮的事物令我感到愉快"
		]
]
//問題陣列
let question=[
	"當你想要放鬆,你會選擇:",
	"你喜歡:",
	"如果你有兩或三天的假期,你會如何安排?",
	"你會更喜歡:",
	"你偏好哪一種活動?",
	"你的理想週末是:",
	"下列敘述符合你的特質?"
];

//題目迭代
let quesNumber=0;
//設一個陣列來储存答案的分類
inputAnswer=[]	;
//各個類別的分數總合
let scoreA=0,scoreB=0,scoreC=0;
//設一個變數為分數計算的結果
let result;
//myChart設為空值，以便重新測驗時圖表上的更新
let myChart=null;
//函式:題目答案地更換
function renderQuestion(){
	//取得dom(id=question)
	let ques=document.getElementById("question");
	//讓題目可以迭代
	ques.textContent=question[quesNumber];
	
}
//製作選項按鈕
function makeButton(opNumber){
	//取得放置<button>元素的父框架
	for(i=0;i<answer[opNumber].length;i++){
		if(answer[opNumber][i]!=""){
			const examContainer=document.getElementById("exam");
	//參數的數字為依照每一個按鈕並每一個題目所分配到的選項
			const button=document.createElement("button");
			button.classList.add("btn", "btn-primary", "rounded-pill", "px-5", "py-3", "my-2", "my-sm-2", "mx-auto","mx-sm-0","option");
			button.setAttribute("datanum",`${i}`)
			examContainer.appendChild(button);
			button.textContent=answer[opNumber][i];
		}
	}	
}
//選項按鈕初始化
function btnInitial(){
	
	answer.forEach(function(item,index){
		makeButton(index);
	})
	const buttonHide=document.querySelectorAll(".option");
	for(i=0;i<buttonHide.length;i++){
		if(buttonHide[i].getAttribute("datanum")!=0){
			buttonHide[i].style.display="none";
		}
	}
}
//下一題按鈕
function btnNext(){
	const buttonReveal=document.querySelectorAll(".option");
	for(i=0;i<buttonReveal.length;i++){	
		//把初始化的選項給清除
	if(buttonReveal[i].getAttribute("datanum")==0){
		buttonReveal[i].style.display="none";
	}
	else if(buttonReveal[i].getAttribute("datanum")==quesNumber){
		buttonReveal[i].style.display="block";
	}
	else if(buttonReveal[i].getAttribute("datanum")==quesNumber-1){
		buttonReveal[i].style.display="none";
	}
	}
	
}
//上一題按鈕
function btnPrev(){
	const buttonReveal=document.querySelectorAll(".option");
	for(i=0;i<buttonReveal.length;i++){
	
	if(buttonReveal[i].getAttribute("datanum")==quesNumber){
		buttonReveal[i].style.display="block";
	}
	else if(buttonReveal[i].getAttribute("datanum")==quesNumber+1){
		buttonReveal[i].style.display="none";
	}
	}
}

//點擊按鈕時始按鈕變色
function colorChange(){
	const btnClick=document.querySelectorAll(".option");
	btnClick.forEach((item,index)=>{
		btnClick[index].addEventListener("click",(e)=>{
			if(e.target.getAttribute("class")!="active"){
				for(i=0;i<btnClick.length;i++){
					btnClick[i].classList.remove("active");
				}
				e.target.classList.add("active");
			}
		})
	})
}
//點擊的時候把答案的分類記錄在陣列裡
function answerRecord(){
	const btnClick=document.querySelectorAll(".option");
	btnClick.forEach((item,index)=>{
		btnClick[index].addEventListener("click",(e)=>{
			//將答案分成ABC三類以及數字123(紀錄按鍵的顏色以及分數換算會用到)
				let answerInfo={};
				if(e.target.innerText==answer[0][quesNumber]){
					//如果想改答案把當前選項刪除
					if(inputAnswer[quesNumber]!={}){
						inputAnswer.splice(quesNumber,1);
					}
					answerInfo.answerType="A";
					answerInfo.typeNo=0;
					inputAnswer.push(answerInfo);
				}else if(e.target.innerText==answer[1][quesNumber]){
					if(inputAnswer[quesNumber]!={}){
						inputAnswer.splice(quesNumber,1);
					}
					answerInfo.answerType="B";
					answerInfo.typeNo=1;
					inputAnswer.push(answerInfo);
				}else if(e.target.innerText==answer[2][quesNumber]){
					if(inputAnswer[quesNumber]!={}){
						inputAnswer.splice(quesNumber,1);
					}
					answerInfo.answerType="C";
					answerInfo.typeNo=2;
					inputAnswer.push(answerInfo);
				}
				
				
		})
	})
	return inputAnswer;
}


//記憶上一題或下一題所按的按鍵並染色
function colorRemember(){
	const btnClick = document.querySelectorAll(".option");
	inputAnswer=answerRecord();
	console.log(inputAnswer[0].typeNo);
	for(i=0;i<btnClick.length;i++){
		//跟answerInfo裡的TypeNo屬性
		if(btnClick[i].innerText==answer[inputAnswer[quesNumber].typeNo][quesNumber]){
			btnClick[i].classList.add("active");
		}
	}
}

//計算每一個選項類別的分數
function countScore(){
	
	inputAnswer=answerRecord();
	console.log(inputAnswer)
	for(i=0;i<question.length;i++){
		if(inputAnswer[i].answerType=="A"){
			scoreA++;
		}else if(inputAnswer[i].answerType=="B"){
			scoreB++;
		}else if(inputAnswer[i].answerType=="C"){
			scoreC++;
		}
	}
	return [scoreA,scoreB,scoreC];
}
//點選"下一題"事件
quesNext=document.getElementById("btnNext");
quesNext.addEventListener("click",(e)=>{
	inputAnswer=answerRecord();
	if(quesNumber==question.length-2){
		quesNext.textContent="提交"
	}
	if(inputAnswer[quesNumber]==undefined){
		alert("請選擇答案在進入下一題");
		return;
	}
		
	if(quesNumber==question.length-1){
		quesNumber=question.length-1;
		finalPage();
		result=countScore();
		renderOutcomes();
		console.log(result);
		return;
	}
	quesNumber++;
	renderQuestion();
	quesFadeIn();
	buttonSlide();
	btnNext();
	
	
});
/*頁面跳轉 */
//進入最終頁面
function finalPage(){
	$(".view-ani-2").addClass("show");
	viewHidden[1].style.display="none";
}

//跳至測試頁面
function secondPage(){
	viewHidden[1].style.display="block";
	viewHidden[0].style.display="none";
}
//再測一次時為了將項目重製:刪除所有的選項按鈕
function deleteButton(){
	const allButton=document.querySelectorAll(".option");
	const examContainer=document.getElementById("exam");
	// 存取每一個按鈕的節點利用for loop逐一刪除
	for(i=0;i<allButton.length;i++){
		examContainer.removeChild(allButton[i]);
	}
}
//點選上一題事件
quesLast=document.getElementById("btnPrev");
quesLast.addEventListener("click",(e)=>{
	
	if(quesNumber==0){
		alert("這已經是第一題囉");
		quesNumber=0;
		return;
	}
	quesNumber--;
	renderQuestion();
	btnPrev();
	colorRemember();
	
});
// 點選再測一次事件
btnAgain=document.getElementById("again");
btnAgain.addEventListener("click",(e)=>{
	quesNumber=0;
	inputAnswer=[];
	scoreA=0;
	scoreB=0;
	scoreC=0;
	quesNext.textContent="下一題";
	deleteButton();
	window.location.reload();
})
//圖表繪製
function renderOutcomes(){
let ctx=document.getElementById("chart");

if(myChart!==null){
	myChart.destroy();
}
 myChart = new Chart(ctx, {
  type: 'bar', //圖表類型
  data: {
    //標題
    labels: ['宅宅型','運動型', '旅遊型'],
    datasets: [{
      label: ['廢指數'], //標籤
      data: [result[0],result[1],result[2]], //資料
      backgroundColor:[
		'rgba(234,80,67,0.8)',
		'rgba(86,168,184,0.8)',
		'rgba(5,56,96,0.8)'
	  ],
      //外框線寬度
      borderWidth: 1
    }]
  },
  options: {
	responsive:true,
	maintainAspectRatio:false,
    scales: {
      y:{
		beginAtZero:true,
		ticks:{
			stepSize:1
		},
		min:0,
		max:5

	  } 
      
    }
  }
});

const number=document.querySelectorAll(".score");
number.forEach((item,index)=>{
	item.textContent=result[index];
})

}








	


	
	
	
	
	
	
	
	
	
	
	
	
	
		
	
