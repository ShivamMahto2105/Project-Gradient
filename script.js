let btn1 = document.getElementById("mybutton");
let btn2 = document.getElementById("mybutton2");
let copycode = document.querySelector(".CopyCode");
let rgb1 = "#54d542";
let rgb2 = "#004773";

const hexvalues = () => {
  let hexadecimal = "0123456789abcdef";
  let hexcolor = "#";
  for (let i = 0; i < 6; i++) {
    hexcolor += hexadecimal[Math.floor(Math.random() * hexadecimal.length)];
  }
  // console.log(hexcolor)
  return hexcolor;
};

const handleButton1 = () => {
  rgb1 = hexvalues();
  btn1.innerHTML = rgb1;
  console.log(rgb1);
  document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`;
  copycode.innerHTML = `background-image: linear-gradient(to right, ${rgb1}, ${rgb2})`;
};

const handleButton2 = () => {
  rgb2 = hexvalues();
  btn2.innerHTML = rgb2;
  console.log(rgb2);
  document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1} ,  ${rgb2})`;
  copycode.innerHTML = `background-image: linear-gradient(to right, ${rgb1}, ${rgb2})`;
};

copycode.addEventListener("click", () => {
  navigator.clipboard.writeText(copycode.innerText);
});

btn1.addEventListener("click", handleButton1);
btn2.addEventListener("click", handleButton2);
