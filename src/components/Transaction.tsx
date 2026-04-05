export default function Transaction({ data }: any) {
  return (
    <div className="table-box">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={4}>No transactions found</td>
            </tr>
          ) : (
            data.map((t: any) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td className={t.type === 'income' ? 'green' : 'red'}>
                  ₹{t.amount}
                </td>
                <td>{t.category}</td>
                <td>{t.type}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
