const a = ["apple", "bannana", "grapes", "watermelon", "mengo", "pineapple"];
const b = [
  "gvava",
  "kiwi",
  "chikoo",
  "apple",
  "strawberry",
  "mengo",
  "bannana",
];

function Inter () {
  let intersection = a.filter(x => b.includes(x))

  document.getElementById('res').innerHTML = 'same value is: ' + intersection
}
