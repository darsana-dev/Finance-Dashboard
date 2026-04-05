export default function Chart({ data }: any) {
  // normalize values for line chart
  const max = Math.max(...data.map((d: any) => d.amount));

  const points = data
    .map((d: any, i: number) => {
      const x = (i / (data.length - 1)) * 300;
      const y = 150 - (d.amount / max) * 120;
      return `${x},${y}`;
    })
    .join(' ');

  // category breakdown
  const categories: any = {};
  data.forEach((d: any) => {
    categories[d.category] = (categories[d.category] || 0) + d.amount;
  });

  const categoryArray = Object.entries(categories);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 20,
        marginTop: 20,
      }}
    >
      {/* LINE CHART */}
      <div className="table-box">
        <h3>Balance Trend</h3>

        <svg width="100%" height="160">
          <polyline
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            points={points}
            style={{
              strokeDasharray: 500,
              strokeDashoffset: 500,
              animation: 'draw 1s forwards',
            }}
          />
        </svg>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 12,
          }}
        >
          {data.map((d: any) => (
            <span key={d.id}>{d.date.slice(5)}</span>
          ))}
        </div>
      </div>

      {/* BAR CHART (category) */}
      <div className="table-box">
        <h3>Spending Breakdown</h3>

        <div
          style={{ display: 'flex', gap: 10, alignItems: 'end', height: 150 }}
        >
          {categoryArray.map(([name, value]: any, i: number) => (
            <div key={i} style={{ textAlign: 'center', flex: 1 }}>
              <div
                style={{
                  height: `${(value / max) * 120}px`,
                  background: '#3b82f6',
                  borderRadius: 6,
                  transition: '0.3s',
                }}
              />
              <p style={{ fontSize: 12, marginTop: 5 }}>{name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
