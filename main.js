const btn = document.getElementById("btn");
const userDiv = document.getElementById("user");

btn.onclick = () => {
  fetch("https://randomuser.me/api/")
    .then(res => res.json())
    .then(data => {
      const u = data.results[0];

      userDiv.innerHTML = `
        <img src="${u.picture.large}">
        <h2>${u.name.first} ${u.name.last}</h2>
        <p>${u.email}</p>
      `;
    });
};