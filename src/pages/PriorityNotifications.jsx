export default function PriorityNotifications({ data }) {
  return (
    <div>
      <h3>Priority Notifications</h3>

      {data.map((n) => (
        <div key={n.ID}>
          <p>{n.Type} - {n.Message}</p>
        </div>
      ))}
    </div>
  );
}