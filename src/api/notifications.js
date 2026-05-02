import axios from "axios";

export async function fetchNotifications(token, params = "") {
  const res = await axios.get(
    `http://20.207.122.201/evaluation-service/notifications${params}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return res.data.notifications;
}