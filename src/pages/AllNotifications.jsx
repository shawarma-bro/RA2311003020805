export default function AllNotifications({ data }) {
  return (
    <div>
      <h3>All Notifications</h3>

      {data.map((n) => (
        <div key={n.ID}>
          <p>{n.Type} - {n.Message}</p>
        </div>
      ))}
    </div>
  );
}