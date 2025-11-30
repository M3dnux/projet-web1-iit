function verif() {
    var q1 = document.querySelector('input[name="q1"]:checked');
    var q2 = document.querySelector('input[name="q2"]:checked');
    var q3 = document.querySelector('input[name="q3"]:checked');
    var q4 = document.querySelector('input[name="q4"]:checked');
    var q5 = document.querySelector('input[name="q5"]:checked');
    var q6 = document.querySelector('input[name="q6"]:checked');
    var q7 = document.querySelector('input[name="q7"]:checked');
    var q8 = document.querySelector('input[name="q8"]:checked');
    var q9 = document.querySelector('input[name="q9"]:checked');
    var q10 = document.querySelector('input[name="q10"]:checked');
    var q11 = document.querySelector('input[name="q11"]:checked');
    var q12 = document.querySelector('input[name="q12"]:checked');
    var q13 = document.querySelector('input[name="q13"]:checked');
    var q14 = document.querySelector('input[name="q14"]:checked');
    var q15 = document.querySelector('input[name="q15"]:checked');
    var q16 = document.querySelector('input[name="q16"]:checked');
    var q17 = document.querySelector('input[name="q17"]:checked');
    
    var erreurs = [];
    
    if (!q1) {
        erreurs.push("Question 1 non répondue.");
    }
    
    if (!q2) {
        erreurs.push("Question 2 non répondue.");
    }
    
    if (!q3) {
        erreurs.push("Question 3 non répondue.");
    }
    
    if (!q4) {
        erreurs.push("Question 4 non répondue.");
    }
    
    if (!q5) {
        erreurs.push("Question 5 non répondue.");
    }
    
    if (!q6) {
        erreurs.push("Question 6 non répondue.");
    }
    
    if (!q7) {
        erreurs.push("Question 7 non répondue.");
    }
    
    if (!q8) {
        erreurs.push("Question 8 non répondue.");
    }
    
    if (!q9) {
        erreurs.push("Question 9 non répondue.");
    }
    
    if (!q10) {
        erreurs.push("Question 10 non répondue.");
    }
    
    if (!q11) {
        erreurs.push("Question 11 non répondue.");
    }
    
    if (!q12) {
        erreurs.push("Question 12 non répondue.");
    }
    
    if (!q13) {
        erreurs.push("Question 13 non répondue.");
    }
    
    if (!q14) {
        erreurs.push("Question 14 non répondue.");
    }
    
    if (!q15) {
        erreurs.push("Question 15 non répondue.");
    }
    
    if (!q16) {
        erreurs.push("Question 16 non répondue.");
    }
    
    if (!q17) {
        erreurs.push("Question 17 non répondue.");
    }
    
    if (erreurs.length > 0) {
        alert("Erreurs de validation :\n\n" + erreurs.join("\n"));
    } else {
        var score = 0;
        
        if (q1.value === 'b') score++;
        if (q2.value === 'a') score++;
        if (q3.value === 'b') score++;
        if (q4.value === 'a') score++;
        if (q5.value === 'b') score++;
        if (q6.value === 'b') score++;
        if (q7.value === 'a') score++;
        if (q8.value === 'b') score++;
        if (q9.value === 'c') score++;
        if (q10.value === 'b') score++;
        if (q11.value === 'a') score++;
        if (q12.value === 'b') score++;
        if (q13.value === 'a') score++;
        if (q14.value === 'b') score++;
        if (q15.value === 'c') score++;
        if (q16.value === 'b') score++;
        if (q17.value === 'a') score++;
        
        var percentage = Math.round((score / 17) * 100);
        
        alert("Quiz validé avec succès !\nVotre score: " + score + "/17 (" + percentage + "%)");
        
        var results = "<h2>Résultats du Quiz</h2>";
        results += "<p><strong>Score: " + score + "/17 (" + percentage + "%)</strong></p>";
        results += "<h3>Détails des réponses:</h3>";
        results += "<p style='color: " + (q1.value === 'b' ? 'green' : 'red') + "'>Question 1: Votre réponse " + q1.value + " - Correct: b</p>";
        results += "<p style='color: " + (q2.value === 'a' ? 'green' : 'red') + "'>Question 2: Votre réponse " + q2.value + " - Correct: a</p>";
        results += "<p style='color: " + (q3.value === 'b' ? 'green' : 'red') + "'>Question 3: Votre réponse " + q3.value + " - Correct: b</p>";
        results += "<p style='color: " + (q4.value === 'a' ? 'green' : 'red') + "'>Question 4: Votre réponse " + q4.value + " - Correct: a</p>";
        results += "<p style='color: " + (q5.value === 'b' ? 'green' : 'red') + "'>Question 5: Votre réponse " + q5.value + " - Correct: b</p>";
        results += "<p style='color: " + (q6.value === 'b' ? 'green' : 'red') + "'>Question 6: Votre réponse " + q6.value + " - Correct: b</p>";
        results += "<p style='color: " + (q7.value === 'a' ? 'green' : 'red') + "'>Question 7: Votre réponse " + q7.value + " - Correct: a</p>";
        results += "<p style='color: " + (q8.value === 'b' ? 'green' : 'red') + "'>Question 8: Votre réponse " + q8.value + " - Correct: b</p>";
        results += "<p style='color: " + (q9.value === 'c' ? 'green' : 'red') + "'>Question 9: Votre réponse " + q9.value + " - Correct: c</p>";
        results += "<p style='color: " + (q10.value === 'b' ? 'green' : 'red') + "'>Question 10: Votre réponse " + q10.value + " - Correct: b</p>";
        results += "<p style='color: " + (q11.value === 'a' ? 'green' : 'red') + "'>Question 11: Votre réponse " + q11.value + " - Correct: a</p>";
        results += "<p style='color: " + (q12.value === 'b' ? 'green' : 'red') + "'>Question 12: Votre réponse " + q12.value + " - Correct: b</p>";
        results += "<p style='color: " + (q13.value === 'a' ? 'green' : 'red') + "'>Question 13: Votre réponse " + q13.value + " - Correct: a</p>";
        results += "<p style='color: " + (q14.value === 'b' ? 'green' : 'red') + "'>Question 14: Votre réponse " + q14.value + " - Correct: b</p>";
        results += "<p style='color: " + (q15.value === 'c' ? 'green' : 'red') + "'>Question 15: Votre réponse " + q15.value + " - Correct: c</p>";
        results += "<p style='color: " + (q16.value === 'b' ? 'green' : 'red') + "'>Question 16: Votre réponse " + q16.value + " - Correct: b</p>";
        results += "<p style='color: " + (q17.value === 'a' ? 'green' : 'red') + "'>Question 17: Votre réponse " + q17.value + " - Correct: a</p>";
        results += "<p>Merci d'avoir participé au quiz !</p>";
        results += "<button onclick='location.reload()' class='btn_contact'>Recommencer le quiz</button>";
        
        document.getElementById("quizForm").innerHTML = "<div style='background: white; padding: 20px; border-radius: 10px;'>" + results + "</div>";
    }
}
