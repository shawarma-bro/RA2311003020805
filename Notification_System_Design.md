This project is a React-based campus notification system.
It fetches notifications from a backend API and shows them in two views:
All Notifications
Priority Notifications
First, the app authenticates using an API call and gets a token.  
That token is used to fetch notifications securely.
After fetching data, the app stores it in React state.
Notifications are sorted based on:
Type importance (Placement > Result > Event)
Latest timestamp first
Then top 10 are shown in Priority view.
A custom logging function is used instead of console.log.
It sends logs to the server for every important action like:
API calls
errors
user actions
The UI has two simple buttons:
Based on selection, different lists are shown.
This system helps students see important notifications first and keeps logs for tracking system behavior.