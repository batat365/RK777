function playRoulette() {
    const result = Math.floor(Math.random() * 75);
    document.getElementById("gameResult").innerHTML = `
        <h3>Roleta 🎡</h3>
        <p>O número sorteado foi: <strong>${result}</strong></p>
    `;
}

function playJackpot() {
    const slots = ["🍒", "🍋", "🔔", "⭐", "7️⃣"];
    const spin = [
        slots[Math.floor(Math.random() * slots.length)],
        slots[Math.floor(Math.random() * slots.length)],
        slots[Math.floor(Math.random() * slots.length)]
    ];
    document.getElementById("gameResult").innerHTML = `
        <h3>Jackpot 🎰</h3>
        <p>${spin.join(" | ")}</p>
        <p>${(new Set(spin).size === 1) ? "🔥 JACKPOT! Você ganhou!" : "😢 Não foi dessa vez"}</p>
    `;
}

function playBlackjack() {
    const cards = ["A♠", "10♦", "K♥", "Q♣", "7♥", "9♠"];
    const player = [cards[Math.floor(Math.random() * cards.length)], cards[Math.floor(Math.random() * cards.length)]];
    const dealer = [cards[Math.floor(Math.random() * cards.length)], cards[Math.floor(Math.random() * cards.length)]];
    document.getElementById("gameResult").innerHTML = `
        <h3>Blackjack 🃏</h3>
        <p><strong>Você:</strong> ${player.join(" - ")}</p>
        <p><strong>Dealer:</strong> ${dealer.join(" - ")}</p>
        <p>${Math.random() > 0.5 ? "🎉 Você ganhou!" : "😢 Dealer venceu!"}</p>
    `;
}
