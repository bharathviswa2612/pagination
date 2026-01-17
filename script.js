const tbody = document.getElementById('tbody');
const buttonsDiv = document.getElementById('buttons');

let currentPage = 1;
const itemsPerPage = 10;
let users = [];

fetch('https://raw.githubusercontent.com/Rajavasanthan/jsondata/master/pagenation.json')
  .then(res => res.json())
  .then(data => {
    users = data;
    showPage(currentPage);
    createPagination();
  })
  .catch(err => console.error(err));

function showPage(page) {
  tbody.innerHTML = '';
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const pageData = users.slice(start, end);

  pageData.forEach(user => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
    `;
    tbody.appendChild(row);
  });

  currentPage = page;
  updateActive();
}

function createPagination() {
  const totalPages = Math.ceil(users.length / itemsPerPage);
  buttonsDiv.innerHTML = '';

  addBtn('First', 1, currentPage === 1);
  addBtn('Previous', currentPage - 1, currentPage === 1);

  for (let i = 1; i <= totalPages; i++) {
    addBtn(i.toString(), i, false);
  }

  addBtn('Next', currentPage + 1, currentPage >= totalPages);
  addBtn('Last', totalPages, currentPage >= totalPages);
}

function addBtn(text, targetPage, disabled) {
  const btn = document.createElement('button');
  btn.className = 'btn btn-outline-primary mx-1';
  btn.textContent = text;

  if (disabled) {
    btn.disabled = true;
    btn.classList.add('disabled');
  }

  if (!isNaN(text) && Number(text) === currentPage) {
    btn.classList.add('active');
  }

  btn.onclick = () => {
    if (!disabled) {
      showPage(targetPage);
      createPagination();
    }
  };

  buttonsDiv.appendChild(btn);
}

function updateActive() {
  document.querySelectorAll('#buttons .btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent == currentPage);
  });
}