document.getElementById('calculateBtn').addEventListener('click', function() {
    const dobInput = document.getElementById('dob').value;
    const result = document.getElementById('result');
  
    if (!dobInput) {
      result.textContent = 'Please enter your date of birth.';
      return;
    }
  
    const birthDate = new Date(dobInput);
    const today = new Date();
  
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();
  
    // Adjust age if birthdate hasn't occurred yet this year
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }
  
    result.textContent = `Your age is ${age} year(s).`;
  });
  