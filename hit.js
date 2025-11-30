async function getUser() {
    let username = document.getElementById("user").value;

    let res = await fetch(`https://api.github.com/users/${username}`);
    let data = await res.json();

    document.getElementById("profile").innerHTML = `
        <img src="${data.avatar_url}" width="150">
        <h3>${data.name}</h3>
        <p>Followers: ${data.followers}</p>
        <p>Repos: ${data.public_repos}</p>
    `;
}
async function getRepo() {
    let username = document.getElementById("user").value;   
    let res = await fetch(`https://api.github.com/users/${username}/repos`);
    let data = await res.json();
    let repoList = '<h3>Repositories:</h3><ul>';
    data.forEach(repo => {
        repoList += `<li><a href="${repo.html_url}" target="_blank">${repo.name}</a></li>`;
    });
    repoList += '</ul>';
    document.getElementById("repos").innerHTML = repoList;
}
async function fetchData() {
    await getUser();
    await getRepo();
}   
document.getElementById("fetchBtn").addEventListener("click", fetchData);
