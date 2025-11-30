const container = document.querySelector("#container");

const button = document.querySelector("#btn")

button.addEventListener("click", ()=> {
 let new_grid_no = Number(prompt("Enter number of squares per side for the new grid:"));
  container.innerHTML = "";
  
  makeDivs(new_grid_no)
})
makeDivs(16)

function makeDivs(new_grid_no) {
    const sq_div = new_grid_no*new_grid_no 
    const squareSize = container.clientWidth / new_grid_no;
    for (let i = 0; i < sq_div; i++ ) {
        const grid_div = document.createElement("div")
        grid_div.classList.add("grid_div")

        grid_div.style.width = `${squareSize}px`;
        grid_div.style.height = `${squareSize}px`;

        grid_div.addEventListener("mouseover", (e)=> {
          e.target.style.backgroundColor = 'black'
        })
        container.appendChild(grid_div)
    }
  }