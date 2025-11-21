{/* <input type="number" id="inchInput" placeholder="Enter inches">
<button onclick="convert()">Convert</button> */}



document.getElementById("convertBtn").addEventListener("click", function (){
    let inches = Number(document.getElementById("input").value);
    let meters = (inches * 0.0254).toFixed(3);

    document.getElementById("result").value = meters + " meter";
  });