
function generateResult() {
  // Get student data
  let student = {
    rollNo: document.getElementById('rollNo').value,
    name: document.getElementById('studentName').value,
    className: document.getElementById('className').value,
    subjects: [
      { name: 'English', marks: parseFloat(document.getElementById('english').value) || 0 },
      { name: 'Math', marks: parseFloat(document.getElementById('math').value) || 0 },
      { name: 'Science', marks: parseFloat(document.getElementById('science').value) || 0 },
      { name: 'Urdu', marks: parseFloat(document.getElementById('urdu').value) || 0 },
      { name: 'Islamiat', marks: parseFloat(document.getElementById('islamiat').value) || 0 }
    ]
  };

  // Validation
  if (!student.name || !student.rollNo || !student.className) {
    alert('Please fill Roll No, Name and Class');
    return;
  }

  // Calculate total and grades
  let total = 0;
  let subjectsHTML = '';
  
  student.subjects.forEach(subject => {
    total += subject.marks;
    let grade = getSubjectGrade(subject.marks);
    subjectsHTML += `
      <tr>
        <td>${subject.name}</td>
        <td>100</td>
        <td>${subject.marks}</td>
        <td>${grade}</td>
      </tr>
    `;
  });

  let percentage = (total / 500) * 100;
  let overallGrade = getOverallGrade(percentage);
  let status = percentage >= 50 ? 'PASS' : 'FAIL';

  // Display data
  document.getElementById('showRollNo').innerText = student.rollNo;
  document.getElementById('showName').innerText = student.name;
  document.getElementById('showClass').innerText = student.className;
  document.getElementById('marksBody').innerHTML = subjectsHTML;
  document.getElementById('totalMarks').innerText = `${total} / 500`;
  document.getElementById('percentage').innerText = `${percentage.toFixed(2)}%`;
  document.getElementById('overallGrade').innerText = overallGrade;
  
  let statusElement = document.getElementById('resultStatus');
  statusElement.innerText = status;
  statusElement.className = status === 'PASS' ? 'pass' : 'fail';

  document.getElementById('resultCard').classList.add('show');
}

function getSubjectGrade(marks) {
  if (marks >= 90) return 'A+';
  if (marks >= 80) return 'A';
  if (marks >= 70) return 'B';
  if (marks >= 60) return 'C';
  if (marks >= 50) return 'D';
  return 'F';
}

function getOverallGrade(percentage) {
  if (percentage >= 90) return 'A+ Excellent';
  if (percentage >= 80) return 'A Very Good';
  if (percentage >= 70) return 'B Good';
  if (percentage >= 60) return 'C Average';
  if (percentage >= 50) return 'D Pass';
  return 'F Fail';
}

function printCard() {
  if (!document.getElementById('resultCard').classList.contains('show')) {
    alert('Pehlay result generate karo');
    return;
  }
  window.print();
}