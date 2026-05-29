function DateTimeCard() {
    const now = new Date();
    const days = [
        "Poniedziałek",
        "Wtorek",
        "Środa",
        "Czwartek",
        "Piątek",
        "Sobota",
        "Niedziela"
    ];
    return (
        <div className="card">
            <h2>Aktualna data i godzina</h2>

            <p>
                Data: {now.getDate()}-{now.getMonth() + 1}-{now.getFullYear()}
            </p>

            <p>
                Godzina: {now.getHours()}:{String(now.getMinutes()).padStart(2, '0')}
            </p>

            <p>
                Dzień tygodnia: {days[now.getDay() - 1]}
            </p>
        </div>
    );
}
export default DateTimeCard;