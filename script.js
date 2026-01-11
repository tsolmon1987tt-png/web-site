document.getElementById('navToggle').addEventListener('click',function(){const n=document.getElementById('nav');n.style.display = n.style.display === 'flex' ? 'none' : 'flex';});
// Update GitHub links placeholder (user should replace with their repo URL)
const githubHref = '#';
document.getElementById('github-link').href = githubHref;
document.getElementById('github-link-2').href = githubHref;