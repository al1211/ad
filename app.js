const ToasterElement = document.querySelector(".logo");

function createToaster(config) {
  return function (content) {
    console.log(`funtion is running ${config.positionX}`);
    const divs = document.createElement("p");
    ToasterElement.appendChild(divs);
    divs.className = `fixed bg-black  text-white px-10 py-20 rounded shodow-lg  ${config.positionX === "right" ? "right-10" : "left-10"} ${config.positionY === "top" ? "top-10" : "bottom-10"}`;
    divs.textContent = `${content}`;
    const removenode = divs.classList[0];
    setTimeout(() => {
      ToasterElement.removeChild(divs);
    }, config.duration * 1000);
  };
}

let toaster = createToaster({
  positionX: "right",
  positionY: "top",
  duration: 3,
  theme: "dark",
});

toaster("This is a dummy");
