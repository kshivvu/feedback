let feedback = "Satisfied";

let ratings = document.querySelectorAll(".ratings");
// console.log(ratings);

ratings.forEach((rating) => {
  rating.addEventListener("click", () => {
    const temp = rating.querySelector("small");
    feedback = temp.innerText;
    // console.log(feedback);

    ratings.forEach((temp1) => {
      temp1.classList.remove("ok");
    });

    rating.classList.add("ok");
    console.log(rating);
  });
});
let input=document.querySelector("input");
input.addEventListener("click", () => {
    let box = document.querySelector(".rate-box");
    let tt = document.querySelector(".tt");
  tt.innerText = "";
  box.innerHTML="";
  input.remove();
  let output = document.createElement("div");
  output.classList.add("ko");
  let heart = document.createElement("div");
  heart.innerText = "💖";
  heart.classList.add("heart");
  output.appendChild(heart);
  let small = document.createElement("p");
  small.innerText = "ThankYou!";
  small.classList.add("thankyou");
  output.appendChild(small);
  box.appendChild(output);
  const inpp = document.querySelector("#in");
  inpp.innerText=`Feedback:${feedback}`;
});
