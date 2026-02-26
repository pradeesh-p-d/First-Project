function calculateCalories() {
    var weight = parseFloat(document.getElementById('weight').value);
    var height = parseFloat(document.getElementById('height').value);
    var age = parseInt(document.getElementById('age').value);
    var gender = document.getElementById('gender').value;
    var activity = parseFloat(document.getElementById('activity').value);

    if (isNaN(weight) || isNaN(height) || isNaN(age)) {
        alert('Please enter valid values for weight, height, and age');
        return;
    }


    var bmr;
    if (gender === 'male') {
        bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
        bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }


    var tdee = bmr * activity;


    var heightInMeters = height / 100;
    var bmi = weight / (heightInMeters * heightInMeters);


    var bodyType = getBodyType(bmi);


    document.getElementById('result').textContent = `Your daily caloric needs: `;
    document.getElementById('result').innerHTML += `<span>${tdee.toFixed(2)} calories</span>`;

    document.getElementById('bodyType').textContent = `Body Type: ${bodyType}`;
}

function getBodyType(bmi) {
    if (bmi < 18.5) {
        return "Ectomorph (Lean and Thin)";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        return "Mesomorph (Athletic and Well-Proportioned)";
    } else if (bmi >= 25 && bmi < 29.9) {
        return "Endomorph (Soft and Round)";
    } else {
        return "Obese (Higher Risk for Health Problems)";
    }
}