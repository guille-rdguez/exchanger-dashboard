import styles from './Card.module.scss';

interface CardProps {
  currencyCode: string;
  rate: number;
  amount: number;
  symbol: string;
}

export default function Card({ currencyCode, rate, amount, symbol }: CardProps) {
  const total = (amount * rate).toFixed(2);

  return (
    <div className={styles.card}>
      <div className={styles.topRow}>
        <span className={styles.pair}>EUR &rarr; {currencyCode}</span>
        <span className={styles.rate}>{rate.toFixed(6)}</span>
      </div>
      <h2 className={styles.currencyTitle}>{currencyCode}</h2>
      <p className={styles.totalAmount}>
        {symbol}{total}
      </p>
    </div>
  );
}