let c = 0;
function count(display) {
  c++;
  document.getElementById(display).innerHTML = 
  `You have clicked the button ${c} times.`;
}

function saveCount(display) {
  localStorage.setItem("count", c);
  document.getElementById(display).innerHTML = "Count Saved!";
  setTimeout(function() {
  document.getElementById(display).innerHTML = 
  `You have clicked the button ${c} times.`;
  }, 1500);
}

function reloadCounter(display) {
  let temp = Number(localStorage.getItem("count")) || 0;
  if (temp == 0) {
    document.getElementById(display).innerHTML = "No count to load.";
  }
  else {
    document.getElementById(display).innerHTML = "Save restored!";
    c = temp;
  }
  setTimeout(function() {
      document.getElementById(display).innerHTML = 
      `You have clicked the button ${c} times.`;
      }, 1500);
}

function deleteCount(display) {
  let temp = Number(localStorage.getItem("count")) || 0;
  if (temp == 0) {
    document.getElementById(display).innerHTML = "No save to delete.";
  }
  else {
    localStorage.setItem("count", 0);
    document.getElementById(display).innerHTML = "Count deleted!";
    c = 0;
  }
  setTimeout(function() {
  document.getElementById(display).innerHTML = 
  `You have clicked the button ${c} times.`;
  }, 1500);
  
}

