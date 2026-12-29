// fetch("https://rickandmortyapi.com/api/character")
//   .then((res) => res.json())
//   .then((data) => {
//     const users = data.results;
//     const url = new URL(window.location.href);
//     const page = Number(url.searchParams.get("page")) || 1;
//     const search = url.searchParams.get("search") || "";
//     const limit = 6;
//     const offset = (page - 1) * limit;
//     const end = offset + limit;
//     const list = document.getElementById("list");

//     const filtered = users.filter((data) => {
//       return data.name.toLowerCase().includes(search.toLowerCase());
//     });

//     filtered.slice(offset, end).forEach((user) => {

//       const div = document.createElement("div");
//       div.className = "card"

//       const img = document.createElement("img");
//       img.setAttribute("src", user.image);

//       const nm = document.createElement("p");
//       nm.className = "nama";
//       nm.textContent = user.name;

//       const stat = document.createElement("p");
//       stat.className = "status";
//       stat.textContent = user.status;

//       const gender = document.createElement("p");
//       gender.className = "gender";
//       gender.textContent = user.gender;

//       list.append(div);
//       div.append(img, nm, gender, stat);
//     });
//   })
//   .catch((err) => {
//     console.log(err);
//   })

async function getUser() {
  const data = await fetch("https://rickandmortyapi.com/api/character")
  const datas = await data.json()
  const users = datas.results;
  const url = new URL(window.location.href);
  const page = Number(url.searchParams.get("page")) || 1;
  const search = url.searchParams.get("search") || "";
  const limit = 6;
  const offset = (page - 1) * limit;
  const end = offset + limit;
  const list = document.getElementById("list");

  const filtered = users.filter((data) => {
    return data.name.toLowerCase().includes(search.toLowerCase());
  });

  filtered.slice(offset, end).forEach((user) => {

    const div = document.createElement("div");
    div.className = "card"

    const img = document.createElement("img");
    img.setAttribute("src", user.image);

    const nm = document.createElement("p");
    nm.className = "nama";
    nm.textContent = user.name;

    const stat = document.createElement("p");
    stat.className = "status";
    stat.textContent = user.status;

    const gender = document.createElement("p");
    gender.className = "gender";
    gender.textContent = user.gender;

    list.append(div);
    div.append(img, nm, gender, stat);
  });
}

getUser()