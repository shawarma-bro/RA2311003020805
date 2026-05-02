export function getTop10(notifications) {
  const weight = {
    Placement: 3,
    Result: 2,
    Event: 1
  };

  return notifications
    .sort((a, b) => {
      const diff = weight[b.Type] - weight[a.Type];
      if (diff !== 0) return diff;

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, 10);
}