import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';


export default function StudentList() {
  console.log("StudentList rendered");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
    const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Name', width: 200 },  
    { field: 'email', headerName: 'Email', width: 250 },
    { field: 'phone', headerName: 'Phone', width: 180 },
    { field: 'website', headerName: 'Website', width: 150 },
    
  ];
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setRows(data);     // DataGrid requires `id`
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <>
    <Paper sx={{ height:900, width: '100%', bgcolor: '' }}>
    <h3>Student List</h3>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
      
        sx={{
          border: 0,
          color: '#1976d2',
          backgroundColor: '000000',
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#a09898ff',
          },
          '& .MuiDataGrid-footerContainer': {
            backgroundColor: '#ece1e1ff',
          },
        }}
      />
    </Paper>
    </>
  );
  
}
