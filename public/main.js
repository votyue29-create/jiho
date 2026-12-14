const API = '/api/diaries';
const $ = (id) => document.getElementById(id);
let diaries = [];

const today = () => new Date().toISOString().slice(0, 10);

function resetForm() {
  $('diaryForm').reset();
  $('diaryId').value = '';
  $('date').value = today();
  $('formTitle').textContent = '일기 쓰기';
  $('submitBtn').textContent = '저장';
  $('cancelBtn').hidden = true;
}

// Read: 리스트 불러오기
async function loadList() {
  const res = await fetch(API);
  diaries = await res.json();
  const list = $('list');
  list.innerHTML = '';
  if (!Array.isArray(diaries) || diaries.length === 0) {
    list.innerHTML = '<p class="empty">아직 작성한 일기가 없습니다.</p>';
    return;
  }
  diaries.forEach((d) => {
    const div = document.createElement('div');
    div.className = 'item';
    const h3 = document.createElement('h3'); h3.textContent = d.title;
    const date = document.createElement('div'); date.className = 'date';
    date.textContent = new Date(d.date).toLocaleDateString('ko-KR');
    const content = document.createElement('div'); content.className = 'content'; content.textContent = d.content;
    const editBtn = document.createElement('button'); editBtn.className = 'edit'; editBtn.textContent = '수정';
    editBtn.onclick = () => startEdit(d);
    const delBtn = document.createElement('button'); delBtn.className = 'del'; delBtn.textContent = '삭제';
    delBtn.onclick = () => removeDiary(d._id);
    div.append(h3, date, content, editBtn, ' ', delBtn);
    list.appendChild(div);
  });
}

function startEdit(d) {
  $('diaryId').value = d._id;
  $('title').value = d.title;
  $('content').value = d.content;
  $('date').value = new Date(d.date).toISOString().slice(0, 10);
  $('formTitle').textContent = '일기 수정';
  $('submitBtn').textContent = '수정 완료';
  $('cancelBtn').hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Create / Update
$('diaryForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = $('diaryId').value;
  const body = { title: $('title').value, content: $('content').value, date: $('date').value };
  const res = await fetch(id ? `${API}/${id}` : API, {
    method: id ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) { alert((await res.json()).message || '저장 실패'); return; }
  resetForm();
  loadList();
});

// Delete
async function removeDiary(id) {
  if (!confirm('정말 삭제할까요?')) return;
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
  if (!res.ok) { alert('삭제 실패'); return; }
  loadList();
}

$('cancelBtn').onclick = resetForm;
resetForm();
loadList();
