function generateBtn(){
    let names=[
    "Buddy", "Sunny", "Champ", "Pal", "Hero",
    "Bunny", "Lucky", "Star", "Mate", "Friend",
    "Smiley", "Happy", "Cool Guy", "Rockstar",
    "Sweetie", "Tiger", "King", "Boss", "Angel"
  ];
    let randomIndex = Math.floor(Math.random() * names.length);
    let nickname = names[randomIndex];
    document.getElementById("result").innerText = "Your Nickname is: " + nickname;
}
document.getElementById("generateBtn").addEventListener("click", generateBtn);
