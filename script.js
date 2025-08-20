let git_tugmasi = document.querySelector(".btn1")

console.log(git_tugmasi)

let www = document.querySelector(".hover")

git_tugmasi.addEventListener("click", mening_birinchi_funksyam)

function mening_birinchi_funksyam() {
        www.classList.toggle('active_list')
}

let rasim_tugmasi = document.querySelector(".btn2")

console.log(rasim_tugmasi)

let vvv = document.querySelector(".hover1")

rasim_tugmasi.addEventListener("click", mening_birinchi_eventm)

function mening_birinchi_eventm() {
        vvv.classList.toggle('active_list')
}
 
let chiqish = document.querySelector(".chiqish_tugmasi");
console.log(chiqish); 

let chchch = document.querySelector(".hover");

chiqish.addEventListener("click", meningBirinchiChiqishTugmam);

function meningBirinchiChiqishTugmam() {
  chchch.classList.toggle("active_list");
}

let chiq = document.querySelector(".chiqish_tugmasi2");

console.log(chiq); 

let chch = document.querySelector(".hover1");

chiq.addEventListener("click", meningikinchiChiqishTugmam);

function meningikinchiChiqishTugmam() {
  chch.classList.remove("active_list");
}1