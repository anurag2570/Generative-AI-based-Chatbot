document.addEventListener('DOMContentLoaded', () => {
  const papersContainer = document.querySelector('.papers');

  fetch('http://localhost:3000/papers')
    .then(res => res.json())
    .then(data => {
      papersContainer.innerHTML = '';
      data.forEach(paper => {
        const div = document.createElement('div');
        div.className = 'paper';
        div.innerHTML = `
          <h3>${paper.title}</h3>
          <a href="http://localhost:3000${paper.file_path}" download>Download</a>
        `;
        papersContainer.appendChild(div);
      });
    });
});
