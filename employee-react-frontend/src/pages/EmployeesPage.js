
import React, { useEffect, useState } from 'react';
import API from '../api';

export default function EmployeesPage() {
  const [data, setData] = useState([]);

  const load = async () => {
    const res = await API.get('/employees');
    setData(res.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Employees</h2>
      <ul>
        {data.map(e => (
          <li key={e._id}>{e.name} - {e.position}</li>
        ))}
      </ul>
    </div>
  );
}
