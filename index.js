let navBar = document.getElementById("nav");

let ques = document.getElementById("ques");

let submit = document.getElementById("submit");

let quesArea = document.getElementById("quesArea");
quesArea.style.overflow = "scroll";

let subjectinput = document.getElementById("subject");
let questionInp = document.getElementById("question");

let resolveBtn = document.getElementById("resolveBtn");

let newBtn = document.getElementById("new");

let response = document.getElementById("response");
let arrayOfQues = [];
let currentTask = null;
let currentTaskElement = null;

let formDiv = document.getElementById("formDiv");
let newAndSeach = document.getElementById("newAndSeach");

let submitResponse = document.getElementById("submitResponse");

let isFavQues = false;

let searching = document.getElementById("searching");
let writtingPart = document.getElementById("writtingPart");
//-------------


writtingPart.addEventListener("click", (e) => {

    let history = e.target.closest(".searchHistory");//

    let newAndSeach = e.target.closest("#newAndSeach");
    let form = e.target.closest("#formDiv");


    if (history) {//1
        let isId = history.dataset.id;
        console.log(history);
        // let favBtn=e.target.closest("#favQues");
        let favBtn = e.target.closest(".favourites");
        let task = arr.find(tasks => tasks.id == isId);
        formDiv.style.display = "none";
        console.log(task.resolved);

        if (favBtn) {
            let svg = favBtn.querySelector("svg");

            if (!isFavQues) {
                svg.classList.add("favAddColor");
                isFavQues = true;
                console.log(e.target.closest("#favQues"));
            }
            else {

                svg.classList.remove("favAddColor");
                isFavQues = false;
                console.log(e.target.closest("#favQues"));
            }

        }
        if (task) {
            currentTask = task;
            currentTaskElement = history;
            createResponse(task, history);
        }

        else return;

    }

    else if (newAndSeach) {//2 seraching is left....

        if (e.target.closest("#new")) {
            response.style.display = "none";
            formDiv.style.display = "block";

        }
    }

    else if (form && response.style.display == "none") {//3

        if (e.target.closest("#submit")) {
            onSubmit();
        }

    }

    else if (response && formDiv.style.display == "none") {//4

        console.log(currentTask);
        if (e.target.closest("#submitResponse")) {
            console.log(currentTask);

            console.log(currentTask);
            if (!currentTask) return;

            if (userName.value != "" && UserContent.value != "" && currentTask) {

                addResponses(userName.value, UserContent.value, currentTask);
            }
            userName.value = "";
            UserContent.value = "";
        }
        // if(e.target.closest("#favourite")){
        //     addToFavourite(currentTask.id, currentTask.id)
        // }
        if (e.target.closest("#likeBtn")) {
            increaseLikeCount(currentTask.id, currentTask.id);
        }
        else if (e.target.closest("#dislikeBtn")) {
            decreaseLikeCount(currentTask.id, currentTask.id)
        }
        else if (e.target.closest("#resolveBtn")) {
            console.log(resolveBtn);
            response.style.display = "none";
            formDiv.style.display = "block";


            if (currentTask) {

                currentTaskElement.resolved = true;
                console.log(currentTask);
                currentTask.resolved = true;

            }
            if (currentTaskElement) {
                console.log(currentTask.resolved, currentTaskElement);
                currentTaskElement.remove();
            }

            currentTask = null;
            currentTaskElement = null;

            storeDataInLocalStorage(arr);
        }
    }
})

let arr;
// let data;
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
   const data = localStorage.getItem("Data");
    
    if (data) {
        try{
        console.log("present", data);
        return JSON.parse(data);
    }
    catch(error){
    console.log("data in local storage");
    return [];
}
    // console.log(data);
    // return [];
}
return [];
}

function createData(tas, showResolved = false, reg = "") {

    if (tas.resolved === true && showResolved === false) {
        return;
    }
    
    quesArea.style.display = "block";

    if (tas.subject != "" && tas.question != "") {
        let createQuesDiv = document.createElement("div");
        createQuesDiv.classList.add("searchHistory");


        createQuesDiv.dataset.id = tas.id;
        let sub = tas.subject;
        let ques = tas.question;
        if (reg !== "") {
            const regex = new RegExp(reg, "gi");
            sub = sub.replace(regex, `<mark>$&</mark>`);
            ques = ques.replace(regex, `<mark>$&</mark>`);
        }
        let createInner=document.createElement("div");
        createInner.classList.add("divs");
        createInner.dataset.id =`divs-${tas.id}`;

        // createQuesDiv.innerHTML = `<div class="divs" id="divs-${tas.id}">
        //  <p>${sub}</p>
        //  <p>${ques}</p>
        // <span><button class="favourites" id="favQues">
        // <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill='none' stroke='currentColor' stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
        // </button></span>
        // <span id="time-${tas.id}"></span>
        //  </div>`;


        let p1=document.createElement("p");
        p1.textContent=sub;

        let p2=document.createElement("p");
        p2.textContent=ques;

        let favBtn=document.createElement("button");
        favBtn.classList.add("favourites");
        favBtn.dataset.id="favQues";
        favBtn.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill='none' stroke='currentColor' stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>`;
        let time=document.createElement("span");
        time.id=`time-${tas.id}`;

        createInner.appendChild(p1);
        createInner.appendChild(p2);
        createInner.appendChild(favBtn);
        createInner.appendChild(time);
        createQuesDiv.appendChild(createInner);

        // (function addTime(task) {
        //     let timeDiv = document.getElementById("time");
        //     // let time = tas.entryTym;
        //     let time=new Date(task);
        //     console.log(time);
        //     storeDataInLocalStorage(arr);

        //     function interval() {
        //         let tym = new Date();
        //         let difference = Math.floor(tym - time)/1000;
        //         console.log(difference);
        //         timeDiv.innerText=`Posted ${difference} seconds ago`;
        //     }
        //     interval();
        //     setInterval(interval,1000);
        //     console.log(time);
        // })(tas.entryTym);
        quesArea.appendChild(createQuesDiv);

        (function addTime(taskTime) {
            let timeDiv = document.querySelector(`#time-${tas.id}`);
            let time = (typeof taskTime==="number")?new Date(taskTime): new Date(Date.parse(taskTime));

            function interval() {
                let currTym = new Date();
                let diff = Math.floor((currTym - time) / 1000);

                if(isNaN(diff)){
                    timeDiv.innerText = "Invalid time";
                    return;
                
                }
                if (diff < 10) {
                    timeDiv.innerText = `few seconds ago`;
                }
                else if (diff < 60) {
                    timeDiv.innerText = `${diff} sec ago`;
                }
                else if (diff < 3600) {
                    let min = Math.floor(diff / 60);
                    timeDiv.innerText = `${min} min ago`;
                }
                else if (diff > 3600 && diff < 86400) {
                    let hrs = Math.floor(diff / 3600);
                    timeDiv.innerText = `${hrs} hr ago`;
                }
                else {
                    let days = Math.floor(diff / 86400);
                    timeDiv.innerText = `${days} days ago`;
                }
            }
            interval();
            setInterval(interval, 1000);

        })(tas.entryTym);

    }

}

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
            resolved: false,
            favQues: [],
            entryTym: Date.now()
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
    let currentTask = task;
    response.style.display = "block";
    sorted = [...task.responseArray].sort((a, b) => b.likeCount - a.likeCount);
    console.log(sorted);


    let responseSubject = document.getElementById("responseSubject");
    responseSubject.value = task.subject;

    let responseQues = document.getElementById("responseQues");
    responseQues.value = task.question;

    let theResponsesWeGet = document.getElementById("theResponsesWeGet");
    theResponsesWeGet.innerHTML = "";

    task.responseArray.forEach(res => {

        console.log(task.responseArray.like);
        let dataOfUser = document.createElement("div");

        dataOfUser.classList.add("dataOfUserEntered");

        // <button id="likeBtn-${res.id}" onclick="increaseLikeCount(${task.id},${res.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-up-icon lucide-thumbs-up"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></svg></button>
        // </span>
    //     dataOfUser.innerHTML = `<h1>${res.name}</h1>
    // <button class="favourite" id="favourite-${res.id}" onclick="addToFavourite(${task.id},${res.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="${res.favourite ? 'red' : 'none'}" stroke="${res.favourite ? 'red' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg></button>
    // <h3>${res.content}</h3>

    // <div id="likeDisBtn">
    // <span>
    // <button id="likeBtn-${res.id}"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-up-icon lucide-thumbs-up"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></svg></button>
    // </span>

    // <span id="likeCount-${res.id}">${res.likeCount}</span>
    // <span>

    // <button id="dislikeBtn-${res.id}"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-down-icon lucide-thumbs-down"><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/><path d="M17 14V2"/></svg></button>
    // </span>

    // <div>`
    let name=document.createElement("h1");
    name.textContent=res.name;

    let content=document.createElement("h3");
    content.textContent=res.content;

    let btn=document.createElement("span");
    btn.innerHTML=`<button id="likeBtn-${res.id}"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-up-icon lucide-thumbs-up"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></svg></button>
    </button>`;

    let span=document.createElement("span");
    span.dataset.id=`likeCount-${res.id}`;
    span.textContent=`${res.likeCount}`;

    let decBtn=document.createElement("span");
    decBtn.innerHTML=`<button id="dislikeBtn-${res.id}"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-down-icon lucide-thumbs-down"><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/><path d="M17 14V2"/></svg></button>`;
   
    dataOfUser.appendChild(name); 
     dataOfUser.appendChild(content); 
        dataOfUser.appendChild(btn); 
    dataOfUser.appendChild(span); 
   dataOfUser.appendChild(decBtn); 
        storeDataInLocalStorage(arr);
        dataOfUser.classList.add("dataOfUserEntered");
        theResponsesWeGet.appendChild(dataOfUser);


    })

}

function checkUserDetails(task) {
    let submitResponse = document.getElementById("submitResponse");

    let theResponsesWeGet = document.getElementById("theResponsesWeGet");
    let userName = document.getElementById("userName");
    let UserContent = document.getElementById("UserContent");

}

function addResponses(name, content, task) {
    console.log(name, content, task);

    let theResponsesWeGet = document.getElementById("theResponsesWeGet");

    let dataOfUser = document.createElement("div");
    if (!task) return;

    if (name.trim() === "" || content.trim() === "") return;
    let addedOne = {
        name: name,
        content: content,
        id: new Date().getTime(),
        likeCount: 0,
        favourite: false
    }

    task.responseArray.push(addedOne);

    storeDataInLocalStorage(arr);

    createResponse(task, null);
}

function clearQuesFromHistoryOnResolve(id, taskToBeDeleted, task) {//*
    console.log(taskToBeDeleted, id);
    task.resolved = true;
    console.log(task);
    taskToBeDeleted.remove();

    storeDataInLocalStorage(arr);
}


function increaseLikeCount(taskId, responseId) {
    arr.forEach((task) => {
        if (task.id === taskId) {
            task.responseArray.forEach((response) => {
                if (response.id === responseId) {

                    response.likeCount++;

                    let likeCount = document.getElementById(`likeCount-${response.id}`);
                    likeCount.style.display = "inline";
                    console.log("likeCount is=", response.likeCount);
                    if (likeCount) {

                        likeCount.innerText = response.likeCount;

                    }
                }
            });
            storeDataInLocalStorage(arr);
            createResponse(task, null);
        }
    });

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
        createResponse(taskId, null);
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

    let searchVal = e.target.value.toLowerCase();
    quesArea.innerHTML = "";


    let result = arr.filter((tasks) => {

        return tasks.subject.toLowerCase().includes(searchVal) ||
            tasks.question.toLowerCase().includes(searchVal);

    });
    if (result.length > 0) {
        // quesArea.innerHTML = createData(basic);
        result.forEach(task => createData(task, false, searchVal));
    }
    else {
        quesArea.innerHTML = "No search found!";
    }
    // addMark(searchVal, result);
})
// function addMark(searchInp, result) {
//     const reg = /searchInp/g;
//     result = result.replace(reg, result);
//     console.log(result);
// }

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
// console.log(ids);