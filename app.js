// access inputs, btns and msgs
const siteNameInput = document.getElementById("siteNameInput");
const siteLinkInput = document.getElementById("siteLinkInput");
const addBtn = document.getElementById("addBtn"); 
let errMsg1 = document.getElementById("errorMsg1");
let errMsg2 = document.getElementById("errorMsg2");
let siteLink = "";
let siteName = "";
let check = false;
let names = JSON.parse(localStorage.getItem("namesKey")) || [];
let links = JSON.parse(localStorage.getItem("linksKey")) || [];
let selectedRow = "";

// to enable the work even after refresh 
if(localStorage.getItem("namesKey")){
    for(let i=0;i<JSON.parse(localStorage.getItem("namesKey")).length;i++){
    let name = names[i];
    let link = links[i]
    build(name,link)
}
}

function validate(){
    errMsg1.innerText = "";
    errMsg2.innerText = "";
    siteName = siteNameInput.value;
    siteLink = siteLinkInput.value;
    if(!siteName == ""){
        check = true;
    }
    else{
        errMsg1.innerText = "Name field can't be empty!";
        check = false;
    }

    if(!siteLink == ""){
        if(siteLink.startsWith("https://") || siteLink.startsWith("http://")){
            check = true;
        }
        else{
            errMsg2.innerText = "URL must start with https:// or http://";
            check = false;
        }
    }
    else{
        check = false;
        errMsg2.innerText = "URL field can't be empty!";
    }

    if(check){
    names.push(siteName);
    links.push(siteLink);
    localStorage.setItem("namesKey",JSON.stringify(names))
    localStorage.setItem("linksKey",JSON.stringify(links))
    build(siteName,siteLink);
    }
}

function build(name,link){
  let html = `<tr>
               <td>${name}</td>
                 <td>
                   <a href="${link}" target="_blank" class="btn text-success btn-visit px-2 py-1" style="border-color: green;">Visit</a>
                 </td>
                 <td>
                   <button class="btn text-danger btn-delete px-2 py-1" style="border-color: red;" onclick="delFunc(this)">Delete</button>
                 </td>
                  <td>
                   <button class="btn text-primary btn-edit px-2 py-1" style="border-color: blue;" onclick="callModal(this)">Edit</button>
                 </td>
               </tr>`;
              Toastify({
  text: "Loading bookmark...",
  className: "info",
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
    gravity:"top",
    position:"center",
  }
}).showToast();
               setTimeout(function(){
                document.querySelector("tbody").innerHTML += html;  
               },1500)
}

function delFunc(line){
let sure = prompt("Are you sure to delete this?","yes").toLowerCase();
   Toastify({
  text: "Deleting bookmark...",
  className: "info",
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
    gravity:"top",
    position:"center",
  }
}).showToast();
setTimeout(function(){
    if(sure == "yes"){
 names = JSON.parse(localStorage.getItem("namesKey"));
links = JSON.parse(localStorage.getItem("linksKey"));
let removeName = line.parentElement.parentElement.firstElementChild.innerText;
let index = names.indexOf(removeName);
names.splice(index,1);
let removeLink = line.parentElement.previousElementSibling.firstElementChild.href;
links.splice(index,1);
localStorage.setItem("namesKey",JSON.stringify(names));
localStorage.setItem("linksKey",JSON.stringify(links));
line.parentElement.parentElement.remove();
   Toastify({
  text: "Bookmark deleted!",
  className: "info",
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
    gravity:"top",
    position:"center",
  }
}).showToast();
}
},1500)
}

function editFunc(){

let newName = document.getElementById("editNameInput").value;
let newLink = document.getElementById("editLinkInput").value;
selectedRow.firstElementChild.innerText = newName;
selectedRow.firstElementChild.nextElementSibling.firstElementChild.href = newLink;

let index = selectedRow.rowIndex-1;
names[index] = newName;
links[index] = newLink; 
localStorage.setItem("namesKey",JSON.stringify(names));
localStorage.setItem("linksKey",JSON.stringify(links));
closeModal();
 Toastify({
  text: "Bookmark edited!",
  className: "info",
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
    gravity:"top",
    position:"center",
  }
}).showToast();

}

function callModal(btn){
   selectedRow = btn.parentElement.parentElement;

  // Open modal using Bootstrap JS
  let modal = new bootstrap.Modal(document.getElementById("modal"));
  modal.show();
}


function closeModal(){
  let modalElement = document.getElementById("modal");
  let modalInstance = bootstrap.Modal.getInstance(modalElement);
  modalInstance.hide();
}
