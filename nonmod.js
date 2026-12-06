// let navBar = document.getElementById("nav");

// let ques = document.getElementById("ques");

// let submit = document.getElementById("submit");

// let quesArea = document.getElementById("quesArea");
// quesArea.style.overflow = "scroll";

// let subjectinput = document.getElementById("subject");
// let questionInp = document.getElementById("question");

// let newBtn = document.getElementById("new");

// let response = document.getElementById("response");
// let arrayOfQues = [];
// let formDiv = document.getElementById("formDiv");
// let newAndSeach = document.getElementById("newAndSeach");

// let submitResponse = document.getElementById("submitResponse");

// let searching = document.getElementById("searching");

// let count = 0;

// let arr;
// let data;
// arr = getDataFromLocalStorage();
// displayDataFromLocalStorage();

// function displayDataFromLocalStorage() {
//     arr.forEach(task => {
//         console.log("created!");
//         createData(task);

//     });
// }

// function storeDataInLocalStorage(arr) {
//     localStorage.setItem("Data", JSON.stringify(arr));

// }

// function getDataFromLocalStorage() {
//     data = localStorage.getItem("Data");
//     if (data) {
//         console.log("present", data);
//         return JSON.parse(data);
//     }
//     console.log(data);
//     return [];
// }

// function createData(tas,showResolved=false) {

//     if(tas.resolved===true && showResolved===false){
//         return;
//     }
//     let taskToBeDeleted = tas;//object h
    
//     quesArea.style.display = "block";

//     if (tas.subject != "" && tas.question != "") {
//         let createQuesDiv = document.createElement("div");
//         createQuesDiv.classList.add("searchHistory");

//         createQuesDiv.addEventListener("click", () => {
//             formDiv.style.display = "none";
//             createResponse(tas, createQuesDiv);

//         })

//         createQuesDiv.innerHTML = `<div class="divs">
//          <p>${tas.subject}</p>
//          <p>${tas.question}</p>
//          </div>`;

//         quesArea.appendChild(createQuesDiv);
//     }

// }

// function onSubmit() {
//     let subjectinput = document.getElementById("subject");
//     let questionInp = document.getElementById("question");

//     if (subjectinput.value == "" && questionInp.value == "") {
//         subjectinput.placeholder = "Subject";
//         subjectinput.classList.toggle("error");

//         questionInp.placeholder = "Question";
//         questionInp.classList.toggle("error");
        
//     }

//     else if (subjectinput.value == "") {
//         subjectinput.classList.toggle("error");
//         subjectinput.placeholder = "Subject";
//         subjectinput.classList.toggle("error");
        
//     }

//     else if (questionInp.value == "") {
//         questionInp.classList.toggle("error");
//         questionInp.placeholder = "Question";
//         questionInp.classList.toggle("error");
       
//     }
//     else {
//         let ta = {
//             id: new Date().getTime(),
//             subject: subjectinput.value,
//             question: questionInp.value,
//             responseArray: [],
//             favourite: [],
//             resolved: false
//         };
        
//         arr.push(ta);

//         storeDataInLocalStorage(arr);
//         createData(ta);
//         subjectinput.classList.toggle("error");
//         questionInp.classList.toggle("error");

//         subjectinput.value = "";
//         questionInp.value = "";
//     }
// }


// function createResponse(task, taskToBeDeleted) {

//     response.style.display = "block";

//     let resolveBtn = document.getElementById("resolveBtn");

//     let responseSubject = document.getElementById("responseSubject");
//     responseSubject.value = task.subject;

//     let responseQues = document.getElementById("responseQues");
//     responseQues.value = task.question;

//     let theResponsesWeGet = document.getElementById("theResponsesWeGet");
//     theResponsesWeGet.innerHTML = "";

//     task.responseArray.forEach(res => {
      
//         let dataOfUser = document.createElement("div");
        
//         dataOfUser.classList.add("dataOfUserEntered");

//         dataOfUser.innerHTML = `<h1>${res.name}</h1>
//     <button class="favourite" id="favourite-${res.id}" onclick="addToFavourite(${task.id},${res.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="${res.favourite ? 'red' : 'none'}" stroke="${res.favourite ? 'red' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg></button>
//     <h3>${res.content}</h3>

//     <div id="likeDisBtn">
//     <span>
//     <button id="likeBtn-${res.id}" onclick="increaseLikeCount(${task.id},${res.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-up-icon lucide-thumbs-up"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></svg></button>
//     </span>

//     <span id="likeCount-${res.id}">${res.likeCount}</span>
//     <span>

//     <button id="dislikeBtn-${res.id}" onclick="decreaseLikeCount(${task.id},${res.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-down-icon lucide-thumbs-down"><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/><path d="M17 14V2"/></svg></button>
//     </span>

//     <div>`
//         dataOfUser.classList.add("dataOfUserEntered");
//         theResponsesWeGet.appendChild(dataOfUser);
//     })

//     resolveBtn.onclick= () => {
//         response.style.display = "none";
//         formDiv.style.display = "block";
   
//         console.log(task);
        
//         console.log(task.id, taskToBeDeleted,task); 
//         task.resolved=true;
//         taskToBeDeleted.remove();

//         // clearQuesFromHistoryOnResolve(task.id, taskToBeDeleted);
//         storeDataInLocalStorage(arr);
//     }


//     checkUserDetails(task);
// }
// function checkUserDetails(task) {
//     let submitResponse = document.getElementById("submitResponse");
//     submitResponse.onclick=null;
//     let theResponsesWeGet = document.getElementById("theResponsesWeGet");
//     let userName = document.getElementById("userName");
//     let UserContent = document.getElementById("UserContent");


//     submitResponse.onclick = () => {
//         if (userName.value != "" && UserContent.value != "") {
//             console.log("hi added");
//             addResponses(userName.value.trim(), UserContent.value.trim(), task);

//             userName.value = "";
//             UserContent.value = "";

//         }
//     }
// }

// function addResponses(name, content, task) {
//     console.log(name,content,task)

//     let theResponsesWeGet = document.getElementById("theResponsesWeGet");

//     let dataOfUser = document.createElement("div");

//     let addedOne = {
//         name: name,
//         content: content,
//         id: new Date().getTime(),
//         likeCount: 0,
//         favourite: false
//     }
// // console.log(arr)
//     arr.forEach((array) => {
//         if (array.id === task.id) {

//             array.responseArray.push(addedOne);

//         }
//     })

//     dataOfUser.innerHTML = `<h1>${addedOne.name}</h1> 
//     <button class="favourite" id="favourite-${addedOne.id}" onclick="addToFavourite(${task.id},${addedOne.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg></button>
//     <h3>${addedOne.content}</h3>
//     <div id="likeDisBtn">
//     <span>
//     <button id="likeBtn-${addedOne.id}" onclick="increaseLikeCount(${task.id},${addedOne.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-up-icon lucide-thumbs-up"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></svg></button>
//     </span>

//     <span id="likeCount-${addedOne.id}">${addedOne.likeCount}</span>
//     <span>

//     <button id="dislikeBtn-${addedOne.id}" onclick="decreaseLikeCount(${task.id},${addedOne.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-down-icon lucide-thumbs-down"><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/><path d="M17 14V2"/></svg></button>
//     </span>

//     <div>`

//     dataOfUser.classList.add("dataOfUserEntered");

//     theResponsesWeGet.appendChild(dataOfUser);
//     storeDataInLocalStorage(arr);
// }

// function clearQuesFromHistoryOnResolve(id, taskToBeDeleted,task) {//*
//     console.log(taskToBeDeleted,id);
//     task.resolved = true;
//     console.log(task);
//     taskToBeDeleted.remove();
    
//     // taskToBeDeleted.resolved=null;

// //    arr.find((task)=>{
// //     if(id==task.id){
// //         task.resolved=true;
// //         console.log("deleteed");
// //     }
// //    })
//    storeDataInLocalStorage(arr);
// }
// console.log(quesArea.childNodes);``

// newBtn.addEventListener("click", () => {

//     response.style.display = "none";
//     subjectinput.value = "";
//     formDiv.style.display = "block";
//     questionInp.value = "";
// })


// function increaseLikeCount(taskId, responseId) {
//     arr.forEach((task) => {
//         if (task.id === taskId) {
//             task.responseArray.forEach((response) => {
//                 if (response.id === responseId) {
//                     console.log("lo");
//                     response.likeCount++;

//                     let likeCount = document.getElementById(`likeCount-${response.id}`);
//                     likeCount.style.display = "inline";
//                     console.log("likeCount is=", response.likeCount);
//                     if (likeCount) {
//                         console.log("meow");
//                         // likeCount.style.display="block";
//                         likeCount.innerText = response.likeCount;
//                     }
//                 }
//             });
//         }

//     });
//     storeDataInLocalStorage(arr);

// }

// function decreaseLikeCount(taskId, responseId) {
//     arr.forEach((task) => {
//         if (task.id === taskId) {
//             task.responseArray.forEach((res) => {
//                 if (res.id === responseId && res.likeCount > 0) {
//                     res.likeCount--;
//                     let likeCount = document.getElementById(`likeCount-${res.id}`);
//                     if (likeCount)
//                         likeCount.innerText = res.likeCount;
//                 }
//             })
//         }
//     })
//     storeDataInLocalStorage(arr);

// }
// function addToFavourite(taskId, responseId) {


//     arr.forEach((task) => {
//         if (task.id === taskId) {
//             task.responseArray.forEach((res) => {
//                 if (res.id === responseId) {
//                     if (res.favourite == false) {
//                         res.favourite = true;
//                         if (res.favourite) {
//                             let favourite = document.getElementById(`favourite-${res.id}`);
//                             console.log("color changed");

//                             favourite.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="red" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>`;

//                         }
//                         else res.favourite = false;
//                         storeDataInLocalStorage(arr);
//                     }
//                     else {
//                         res.favourite = false;
//                         let favourite = document.getElementById(`favourite-${res.id}`);
//                         console.log("color changed");

//                         favourite.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>`;
//                     }
//                 }
//             });
//         }
//     });
//     storeDataInLocalStorage(arr);
// }
    
// searching.addEventListener("input", (e) => {
//     // if(e.target.value){
//     // console.log(e);
//     let searchVal=e.target.value.toLowerCase();
//     quesArea.innerHTML = "";
//     // console.log("CHILDNODES",quesArea.childNodes);
//     // console.log("CHILDRESN",quesArea.children);
//     // quesArea.childNodes.forEach((ques) => {
//     //     ques.childNodes.forEach((basic) => {
//     //         console.log(basic);
//     //         console.log(basic.children[0].innerText);

//     //         if (basic.children[0].innerText.toLowerCase().includes(searchVal)) {

//     //             quesArea.innerHTML = createData(basic);
                
//     //         }
//     //         else {
//     //            quesArea.innerHTML = "No search found!";
//     //         }
          
//     //     })
//     // })
    
//     let result=arr.filter((tasks)=>{
//        return tasks.subject.toLowerCase().includes(searchVal) ||
//         tasks.question.toLowerCase().includes(searchVal);

//     });
// if(result.length>0){
//     // quesArea.innerHTML = createData(basic);
//     result.forEach(task=> createData(task));  
// }
// else{
//   quesArea.innerHTML = "No search found!";   
// }
// })

// // var alert=10;
// // window.alert("hello WOrld");

// // const arr=[12,23,32,45];
// // const arr2=arr.map(()=>{

// // })
// // console.log(arr);
// // const arr3=arr.map(()=>{
// // return 10;
// // })
// // console.log(arr3);








/*
let navBar = document.getElementById("nav");

let ques = document.getElementById("ques");

let submit = document.getElementById("submit");

let quesArea = document.getElementById("quesArea");
quesArea.style.overflow = "scroll";

let subjectinput = document.getElementById("subject");
let questionInp = document.getElementById("question");

let newBtn = document.getElementById("new");

let response = document.getElementById("response");
let arrayOfQues = [];
let formDiv = document.getElementById("formDiv");
let newAndSeach = document.getElementById("newAndSeach");

let submitResponse = document.getElementById("submitResponse");

let searching = document.getElementById("searching");
let writtingPart=document.getElementById("writtingPart");
//-------------

let arr;
let data;
arr = getDataFromLocalStorage();
displayDataFromLocalStorage();

function displayDataFromLocalStorage() {
    arr.forEach(task => {
        console.log("created!");
        createData(task);

    });
}

function storeDataInLocalStorage(arr) {
    localStorage.setItem("Data", JSON.stringify(arr));

}

function getDataFromLocalStorage() {
    data = localStorage.getItem("Data");
    if (data) {
        console.log("present", data);
        return JSON.parse(data);
    }
    console.log(data);
    return [];
}


function createData(tas,showResolved=false) {

    if(tas.resolved===true && showResolved===false){
        return;
    }
    let taskToBeDeleted = tas;//object h
    
    quesArea.style.display = "block";

    if (tas.subject != "" && tas.question != "") {
        let createQuesDiv = document.createElement("div");
        createQuesDiv.classList.add("searchHistory");
        
        createQuesDiv.dataset.id=tas.id;
        // createQuesDiv.addEventListener("click", () => {
        //     formDiv.style.display = "none";
        //     createResponse(tas, createQuesDiv);

        // })
        // quesArea.onclick = (e)=>{
        //     console.log(e.target);
        // }

        createQuesDiv.innerHTML = `<div class="divs" id="divs-${tas.id}">
         <p>${tas.subject}</p>
         <p>${tas.question}</p>
         </div>`;

        quesArea.appendChild(createQuesDiv);
    }

}

quesArea.addEventListener("click",(e)=>{

let history=e.target.closest(".searchHistory");
console.log(history);
if(!history) return;  

let taskId=Number(history.dataset.id);
console.log(taskId);

let task=arr.find(task => task.id === taskId);  
if(!task){
    return;
}
formDiv.style.display="none";
createResponse(task,history);
})



function onSubmit() {
    let subjectinput = document.getElementById("subject");
    let questionInp = document.getElementById("question");

    if (subjectinput.value == "" && questionInp.value == "") {
        subjectinput.placeholder = "Subject";
        subjectinput.classList.toggle("error");

        questionInp.placeholder = "Question";
        questionInp.classList.toggle("error");
        
    }

    else if (subjectinput.value == "") {
        subjectinput.classList.toggle("error");
        subjectinput.placeholder = "Subject";
        subjectinput.classList.toggle("error");
        
    }

    else if (questionInp.value == "") {
        questionInp.classList.toggle("error");
        questionInp.placeholder = "Question";
        questionInp.classList.toggle("error");
       
    }
    else {
        let ta = {
            id: new Date().getTime(),
            subject: subjectinput.value,
            question: questionInp.value,
            responseArray: [],
            favourite: [],
            resolved: false
        };
        
        arr.push(ta);

        storeDataInLocalStorage(arr);
        createData(ta);
        subjectinput.classList.toggle("error");
        questionInp.classList.toggle("error");

        subjectinput.value = "";
        questionInp.value = "";
    }
}
let sorted;
function createResponse(task, taskToBeDeleted) {

    response.style.display = "block";

    task.responseArray.sort((a,b)=> b.likeCount - a.likeCount);
    console.log(sorted);
    let resolveBtn = document.getElementById("resolveBtn");

    let responseSubject = document.getElementById("responseSubject");
    responseSubject.value = task.subject;

    let responseQues = document.getElementById("responseQues");
    responseQues.value = task.question;

    let theResponsesWeGet = document.getElementById("theResponsesWeGet");
    theResponsesWeGet.innerHTML = "";

    task.responseArray.forEach(res => {
        // sorted.forEach(res => {
    // if(task.responseArray.like){}
      console.log(task.responseArray.like);
        let dataOfUser = document.createElement("div");
        
        dataOfUser.classList.add("dataOfUserEntered");

          
        dataOfUser.innerHTML = `<h1>${res.name}</h1>
    <button class="favourite" id="favourite-${res.id}" onclick="addToFavourite(${task.id},${res.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="${res.favourite ? 'red' : 'none'}" stroke="${res.favourite ? 'red' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg></button>
    <h3>${res.content}</h3>

    <div id="likeDisBtn">
    <span>
    <button id="likeBtn-${res.id}" onclick="increaseLikeCount(${task.id},${res.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-up-icon lucide-thumbs-up"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></svg></button>
    </span>

    <span id="likeCount-${res.id}">${res.likeCount}</span>
    <span>

    <button id="dislikeBtn-${res.id}" onclick="decreaseLikeCount(${task.id},${res.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-down-icon lucide-thumbs-down"><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/><path d="M17 14V2"/></svg></button>
    </span>

    <div>`
        storeDataInLocalStorage(arr);
        dataOfUser.classList.add("dataOfUserEntered");
        theResponsesWeGet.appendChild(dataOfUser);
        
         
    })

    resolveBtn.onclick= () => {
        response.style.display = "none";
        formDiv.style.display = "block";
   
        console.log(task);
        
        console.log(task.id, taskToBeDeleted,task); 
        task.resolved=true;
        taskToBeDeleted.remove();

       
        storeDataInLocalStorage(arr);
    }


    checkUserDetails(task);
}
function checkUserDetails(task) {
    let submitResponse = document.getElementById("submitResponse");
    submitResponse.onclick=null;
    let theResponsesWeGet = document.getElementById("theResponsesWeGet");
    let userName = document.getElementById("userName");
    let UserContent = document.getElementById("UserContent");


    submitResponse.onclick = () => {
        if (userName.value != "" && UserContent.value != "") {
            console.log("hi added");
            addResponses(userName.value.trim(), UserContent.value.trim(), task);

            userName.value = "";
            UserContent.value = "";

        }
    }
}

function addResponses(name, content, task) {
    console.log(name,content,task)

    let theResponsesWeGet = document.getElementById("theResponsesWeGet");

    let dataOfUser = document.createElement("div");

    let addedOne = {
        name: name,
        content: content,
        id: new Date().getTime(),
        likeCount: 0,
        favourite: false
    }

    arr.forEach((array) => {
        if (array.id === task.id) {

            array.responseArray.push(addedOne);

        }
    })
// storeDataInLocalStorage(arr);
    dataOfUser.innerHTML = `<h1>${addedOne.name}</h1> 
    <button class="favourite" id="favourite-${addedOne.id}" onclick="addToFavourite(${task.id},${addedOne.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg></button>
    <h3>${addedOne.content}</h3>
    <div id="likeDisBtn">
    <span>
    <button id="likeBtn-${addedOne.id}" onclick="increaseLikeCount(${task.id},${addedOne.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-up-icon lucide-thumbs-up"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></svg></button>
    </span>

    <span id="likeCount-${addedOne.id}">${addedOne.likeCount}</span>
    <span>

    <button id="dislikeBtn-${addedOne.id}" onclick="decreaseLikeCount(${task.id},${addedOne.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-down-icon lucide-thumbs-down"><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/><path d="M17 14V2"/></svg></button>
    </span>

    <div>`

    dataOfUser.classList.add("dataOfUserEntered");

    theResponsesWeGet.appendChild(dataOfUser);
    storeDataInLocalStorage(arr);
}

function clearQuesFromHistoryOnResolve(id, taskToBeDeleted,task) {//*
    console.log(taskToBeDeleted,id);
    task.resolved = true;
    console.log(task);
    taskToBeDeleted.remove();

   storeDataInLocalStorage(arr);
}

newBtn.addEventListener("click", () => {

    response.style.display = "none";
    subjectinput.value = "";
    formDiv.style.display = "block";
    questionInp.value = "";
})


function increaseLikeCount(taskId, responseId) {
    arr.forEach((task) => {
        if (task.id === taskId) {
            task.responseArray.forEach((response) => {
                if (response.id === responseId) {
                    console.log("lo");
                    response.likeCount++;

                    let likeCount = document.getElementById(`likeCount-${response.id}`);
                    likeCount.style.display = "inline";
                    console.log("likeCount is=", response.likeCount);
                    if (likeCount) {
                        console.log("meow");
                        // likeCount.style.display="block";
                        likeCount.innerText = response.likeCount;
                    }
                }
            });
            storeDataInLocalStorage(arr);
            createResponse(task,null);
        }
    });
    // storeDataInLocalStorage(arr);
}

function decreaseLikeCount(taskId, responseId) {
    arr.forEach((task) => {
        if (task.id === taskId) {
            task.responseArray.forEach((res) => {
                if (res.id === responseId && res.likeCount > 0) {
                    res.likeCount--;

                    
                    let likeCount = document.getElementById(`likeCount-${res.id}`);
                    if (likeCount)
                        likeCount.innerText = res.likeCount;
                }
            })
            
        }
        createResponse(taskId,null);
    })
    storeDataInLocalStorage(arr);
    

}
function addToFavourite(taskId, responseId) {


    arr.forEach((task) => {
        if (task.id === taskId) {
            task.responseArray.forEach((res) => {
                if (res.id === responseId) {
                    if (res.favourite == false) {
                        res.favourite = true;
                        if (res.favourite) {
                            let favourite = document.getElementById(`favourite-${res.id}`);
                            console.log("color changed");

                            favourite.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="red" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>`;

                        }
                        else res.favourite = false;
                        storeDataInLocalStorage(arr);
                    }
                    else {
                        res.favourite = false;
                        let favourite = document.getElementById(`favourite-${res.id}`);
                        console.log("color changed");

                        favourite.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>`;
                    }
                }
            });
        }
    });
    storeDataInLocalStorage(arr);
}
    
searching.addEventListener("input", (e) => {
   
    let searchVal=e.target.value.toLowerCase();
    quesArea.innerHTML = "";
    
    
    let result=arr.filter((tasks)=>{
       return tasks.subject.toLowerCase().includes(searchVal) ||
        tasks.question.toLowerCase().includes(searchVal);

    });
if(result.length>0){
    // quesArea.innerHTML = createData(basic);
    result.forEach(task=> createData(task));  
}
else{
  quesArea.innerHTML = "No search found!";   
}
})

// var alert=10;
// window.alert("hello WOrld");

// const arr=[12,23,32,45];
// const arr2=arr.map(()=>{

// })
// console.log(arr);
// const arr3=arr.map(()=>{
// return 10;
// })
// console.log(arr3);
// for(let i=0;i<5;i++){
//    const  id= setTimeout(()=>{
//         console.log(i);
//     },1000);
//     setTimeout(()=>{
//         console.log(id);
//     },1000);
// }
// console.log(typeof(NaN)==="number");

// console.log(arr);
// let ids=document.createElement("me");
// ids.dataset.id="try";
// console.log(ids);*/