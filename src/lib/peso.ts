const money = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });

/** "₱2,408.33" */
export const peso = (amount: number) => money.format(amount);

/** A daily rate, without the .00 when it is whole: "₱500" */
export const rateText = (rate: number) => peso(rate).replace(/\.00$/, '');
