let file_one;
let file_two;

buttonClick = () => {
    file_one = document.getElementById('oldtext');
    file_two = document.getElementById('newtext');

  const result = diffing(file_one.value, file_two.value);
  renderResult(result);

}
const diffing = (file_one, file_two) => {
    const array_1 = file_one.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    const array_2 = file_two.split('\n').map(line => line.trim()).filter(line => line.length > 0);
        const m = array_1.length+1;
        const n = array_2.length+1;
        const dp = [];

        for(let i = 0; i < m; i++){
            if(!dp[i]) dp.push([]);
            for(let j = 0; j < n; j++){
                if(!dp[i][j]) dp[i][j] = 0;
            }
        }
        for(let i = 1; i < m; i++){
            for(let j = 1; j < n; j++){
                if(array_1[i-1] === array_2[j-1]){
                    dp[i][j] = dp[i-1][j-1] + 1;
                }
                else{
                    dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
                }
            }
        }
        let i = m-1;
        let j = n-1;
        let pairs=[];
        while( i>0 && j>0){
            if(array_1[i-1] === array_2[j-1]){
                let arr = [i-1,j-1];
                pairs.push(arr);
                i--;
                j--;
            }
            else if(dp[i-1][j] >= dp[i][j-1]){
                i--;
            }
            else j--;
        }
        
        pairs.reverse();
        pairs.push([m,n]);
        return buildDiff(array_1,array_2, pairs);

}
function buildDiff(oldLines, newLines, lcsPairsSentinel) {
  const result = [];
  
  let prevI = 0;
  let prevJ = 0;

  for (const [matchI, matchJ] of lcsPairsSentinel) {

    // 1. Handle deletions (old segments before next anchor)
    for (let i = prevI; i < matchI; i++) {
      result.push({
        type: "DELETE",
        value: oldLines[i]
      });
    }

    // 2. Handle insertions (new segments before next anchor)
    for (let j = prevJ; j < matchJ; j++) {
      result.push({
        type: "INSERT",
        value: newLines[j]
      });
    }

    // 3. Handle equal line (the matched anchor itself, unless sentinel)
    if (matchI < oldLines.length && matchJ < newLines.length) {
      result.push({
        type: "EQUAL",
        value: oldLines[matchI] // same as newLines[matchJ]
      });
    }

    // 4. Move the previous pointers forward
    prevI = matchI + 1;
    prevJ = matchJ + 1;
  }

  return result;
};

// const result = diffing(file_one.value,file_two.value);
renderResult = (result) => {
  const container = document.createElement("div");

  result.forEach((ele) => {
    const wrapper = document.createElement("div");
    const pre = document.createElement("pre");

    // background color based on type
    if (ele.type === "INSERT") {
      wrapper.style.background = "rgba(72, 241, 66, 0.5)";
    } else if (ele.type === "DELETE") {
      wrapper.style.background = "rgba(234, 4, 4, 0.5)";
    }

    // This prevents HTML from being interpreted
    pre.textContent = ele.value;

    wrapper.appendChild(pre);
    container.appendChild(wrapper);
  });

  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "";           // clear previous
  resultDiv.appendChild(container);   // insert safely
  
};





