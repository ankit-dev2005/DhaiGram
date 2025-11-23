var arr = [
    { dp:"img.jpg"},
    {
        dp:"https://i.pinimg.com/1200x/8e/d8/5a/8ed85a2174928e94834c6f351e1b47ef.jpg",
        story:"https://i.pinimg.com/736x/d9/90/bb/d990bb905aa87b22e9ba3dd40860408d.jpg"
    },
    {
        dp:"https://i.pinimg.com/1200x/0a/cc/eb/0accebdff11834d339d842e58bacf377.jpg",
        story:"https://i.pinimg.com/736x/5b/cc/fa/5bccfa6db3a4ac97d06be7ab3dd65ccf.jpg"
    },
    {
        dp:"https://i.pinimg.com/1200x/2f/89/bd/2f89bdd065004509d8cc22e45b93c194.jpg",
        story:"https://i.pinimg.com/1200x/9b/ca/d5/9bcad518ebffe32a5caced95a5dbab0a.jpg"
    },
    {
        dp:"https://i.pinimg.com/1200x/47/58/e1/4758e11f6a4e2b004534f288388dfca2.jpg",
        story:"https://i.pinimg.com/736x/10/8d/83/108d83bdcd8430d2a0751c3a8010da8b.jpg"
    },
    {
        dp:"https://i.pinimg.com/736x/8d/34/4b/8d344bd1ad46ac85054c68902e9df1b7.jpg",
        story:"https://i.pinimg.com/736x/47/6e/8a/476e8ab00dc221d611a9518db3370329.jpg"
    },
    {
        dp:"https://i.pinimg.com/736x/1f/81/d2/1f81d28202b589a4a4f43928d38d4ffe.jpg",
        story:"https://i.pinimg.com/736x/b7/d4/45/b7d44591a9eb3f595db8c769f1f7fb51.jpg"
    }
]
var storiyan = document.querySelector("#storiyan")
var clutter = " "
arr.forEach(function(elem,idx){
   clutter+= `<div class="story ${idx === 0 ? "my-story" : ""}">
                <img id="${idx}" src="${elem.dp}" alt="">
              </div>` 
})
 

storiyan.innerHTML = clutter;

storiyan.addEventListener("click",function (dets){
document.querySelector("#full-screen").style.display = "block"
document.querySelector("#full-screen").style.backgroundImage = `url(${arr[dets.target.id].story})`
setTimeout(function(){
document.querySelector("#full-screen").style.display = "none"
},10000)
});

var postImg = document.querySelector(".post-img")
var bigHeart = document.querySelector(".post-img i")
var likeButton = document.querySelector(".like-btn")

postImg.addEventListener("dblclick", function(){
    // BIG WHITE HEART
    bigHeart.style.transform = "translate(-50%, -50%) scale(1)"

    // LIKE ACTIVE
    likeButton.classList.replace("ri-heart-line", "ri-heart-fill")
    likeButton.style.color = "red"

    setTimeout(function(){
        bigHeart.style.transform = "translate(-50%, -50%) scale(0)"
    },600)
})

// CLICK LIKE TOGGLE
likeButton.addEventListener("click", function(){
    if(likeButton.classList.contains("ri-heart-line")){
        likeButton.classList.replace("ri-heart-line", "ri-heart-fill")
        likeButton.style.color = "red"
    } else {
        likeButton.classList.replace("ri-heart-fill", "ri-heart-line")
        likeButton.style.color = "white"
    }
})

