export default function SectionHeading({
  pill,
  titleFirst,
  titleSecond,
  firstTone = 'indigo',
  subtitle,
  align = 'center'
}) {
  const secondTone = firstTone === 'indigo' ? 'azure' : 'indigo';

  return (
    <div className={`section-head${align === 'center' ? ' section-head--center' : ''}`}>
      {pill && <span className="pill-badge">{pill}</span>}
      <h2>
        <span className={`tone-${firstTone}`}>{titleFirst}</span>{' '}
        {titleSecond && <span className={`tone-${secondTone}`}>{titleSecond}</span>}
      </h2>
      {subtitle && <p className="section-head__sub">{subtitle}</p>}
    </div>
  );
}
