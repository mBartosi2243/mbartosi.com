function sort(elementId) {
  let numEl = 200;
  let height = [];

  for (let i = 0; i < numEl; i++) {
    height.push(Math.random() * 100);
  }

  for (let i = 0; i < array.length; i++) {
    let item = {width:"12pt", height:toString(height[i])};
    document.getElementById(elementId)
            .innerHTML += "<div width="+ item.width +
            " height=" + height[i] +"px></div>";
  }
}
