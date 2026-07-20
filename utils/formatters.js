export function formatDate(dateValue) {
    const safeDate = dateValue ?? new Date();
    const date = new Date(safeDate);

    if (Number.isNaN(date.getTime())) {
        return "Unknown date";
    }
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

export function formatCurrency(amount) {
    const safeAmount = amount ?? 0;

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(safeAmount);
}