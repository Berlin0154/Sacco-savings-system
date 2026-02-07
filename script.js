let members = [];

const output = document.getElementById('output');
const nameInput = document.getElementById('name');
const amountInput = document.getElementById('amount');

function findMember(name) {
  return members.find(member => member.name.toLowerCase() === name.toLowerCase());
}

function addMember() {
  const name = nameInput.value.trim();
  if (!name) {
    output.innerHTML = `<span style="color: red;">❌ Please enter a member name.</span>`;
    return;
  }
  if (findMember(name)) {
    output.innerHTML = `<span style="color: red;">❌ Member "${name}" already exists.</span>`;
    return;
  }
  members.push({ name: name, balance: 0 });
  output.innerHTML = `<span style="color: green;">✅ Member "${name}" added successfully!</span>`;
  nameInput.value = '';
  amountInput.value = '';
}

function deposit() {
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  if (!name || isNaN(amount) || amount <= 0) {
    output.innerHTML = `<span style="color: red;">❌ Please enter a valid name and deposit amount.</span>`;
    return;
  }
  const member = findMember(name);
  if (!member) {
    output.innerHTML = `<span style="color: red;">❌ Member "${name}" not found.</span>`;
    return;
  }
  member.balance += amount;
  output.innerHTML = `<span style="color: green;">💰 Successfully deposited KES ${amount.toFixed(2)} to ${member.name}'s account.</span>`;
  nameInput.value = '';
  amountInput.value = '';
}

function withdraw() {
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  if (!name || isNaN(amount) || amount <= 0) {
    output.innerHTML = `<span style="color: red;">❌ Please enter a valid name and withdrawal amount.</span>`;
    return;
  }
  const member = findMember(name);
  if (!member) {
    output.innerHTML = `<span style="color: red;">❌ Member "${name}" not found.</span>`;
    return;
  }
  if (member.balance < amount) {
    output.innerHTML = `<span style="color: red;">❌ Insufficient balance. ${member.name} has KES ${member.balance.toFixed(2)}.</span>`;
    return;
  }
  member.balance -= amount;
  output.innerHTML = `<span style="color: green;">💸 Successfully withdrew KES ${amount.toFixed(2)} from ${member.name}'s account.</span>`;
  nameInput.value = '';
  amountInput.value = '';
}

function checkBalance() {
  const name = nameInput.value.trim();
  if (!name) {
    output.innerHTML = `<span style="color: red;">❌ Please enter a member name.</span>`;
    return;
  }
  const member = findMember(name);
  if (!member) {
    output.innerHTML = `<span style="color: red;">❌ Member "${name}" not found.</span>`;
    return;
  }
  output.innerHTML = `<span style="color: blue;">💵 ${member.name}'s balance is KES ${member.balance.toFixed(2)}</span>`;
  nameInput.value = '';
  amountInput.value = '';
}

function showMembers() {
  if (members.length === 0) {
    output.innerHTML = `<span style="color: orange;">ℹ️ No members found.</span>`;
    return;
  }
  let html = '<ul>';
  members.forEach(member => {
    html += `<li>${member.name} - KES ${member.balance.toFixed(2)}</li>`;
  });
  html += '</ul>';
  output.innerHTML = html;
}
function removeMember() {
  const name = nameInput.value.trim();

  if (!name) {
    output.innerHTML = `<span style="color: red;">❌ Please enter a member name to remove.</span>`;
    return;
  }

  const memberIndex = members.findIndex(member => member.name.toLowerCase() === name.toLowerCase());

  if (memberIndex === -1) {
    output.innerHTML = `<span style="color: red;">❌ Member "${name}" not found.</span>`;
    return;
  }

  members.splice(memberIndex, 1); // Remove the member from the array
  output.innerHTML = `<span style="color: green;">✅ Member "${name}" has been removed successfully.</span>`;

  nameInput.value = '';
  amountInput.value = '';
}
