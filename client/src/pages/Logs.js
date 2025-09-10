import React, { useEffect, useState } from 'react';
import { List, ListItem, ListItemText, Typography } from '@mui/material';

function Logs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://localhost:4000/logs', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setLogs(data));
  }, []);

  return (
    <div>
      <Typography variant="h4" gutterBottom>Loguri activități</Typography>
      <List>
        {logs.map(log => (
          <ListItem key={log.id}>
            <ListItemText
              primary={`[${new Date(log.created_at).toLocaleString()}] User ${log.user_id}: ${log.action}`}
            />
          </ListItem>
        ))}
      </List>
    </div>
  );
}

export default Logs;
