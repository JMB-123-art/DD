function rollDice() {
    const diceElement = document.getElementById('dice');
    const numberElement = document.getElementById('dice-number');
    
    // Ajout d'une petite animation
    diceElement.classList.add('shake');
    
    // On efface le chiffre pendant qu'il "roule"
    numberElement.textContent = "";

    // On attend la fin de l'animation
    setTimeout(() => {
        // Génère un nombre entre 1 et 6
        const result = Math.floor(Math.random() * 6) + 1;
        
        // On affiche le chiffre résultant par-dessus le logo
        numberElement.textContent = result;

        diceElement.classList.remove('shake');
    }, 300);
}