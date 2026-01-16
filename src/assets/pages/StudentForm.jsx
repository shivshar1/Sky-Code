import { useState } from 'react';
import {
  Box,
  TextField,
  Checkbox,
  Radio,
  RadioGroup,
  FormControl,
  FormControlLabel,
  FormLabel,
  Button,
  Alert,
  Paper
} from '@mui/material';

function StudentForm() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [isStudent, setIsStudent] = useState(false);
  const [gender, setGender] = useState('male');

  const [alert, setAlert] = useState({
    show: false,
    message: '',
    severity: 'success',
  });

  const showAlert = (message, severity = 'error') => {
    setAlert({ show: true, message, severity });
  };

  const handleSubmit = () => {
    if (!name) return showAlert('Please enter name');
    if (!age) return showAlert('Please enter age');
    if (!email) return showAlert('Please enter email');

    showAlert('Form submitted successfully', 'success');

    console.log('Form submitted', {
      name,
      age,
      email,
      isStudent,
      gender,
    });
  };

  const handleClear = () => {
    setName('');
    setAge('');
    setEmail('');
    setIsStudent(false);
    setGender('male');
    setAlert({ show: false, message: '', severity: 'success' });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // bgcolor: '#f5f5f5',
      }}
    >
      <Paper sx={{ p: 4, maxWidth: 500, width: '100%' }} elevation={3}>
        <h2>Student Form</h2>

        {/* Alert */}
        {alert.show && (
          <Alert
            severity={alert.severity}
            variant="filled"
            sx={{ mb: 2 }}
          >
            {alert.message}
          </Alert>
        )}  

        <TextField
          fullWidth
          margin="normal"
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <FormControlLabel
          control={
            <Checkbox
              checked={isStudent}
              onChange={(e) => setIsStudent(e.target.checked)}
            />
          }
          label="Is Student"
        />

        <FormControl sx={{ mt: 2 }}>
          <FormLabel>Gender</FormLabel>
          <RadioGroup
            row
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <FormControlLabel value="male" control={<Radio />} label="Male" />
            <FormControlLabel value="female" control={<Radio />} label="Female" />
          </RadioGroup>
        </FormControl>

        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
          <Button variant="contained" onClick={handleSubmit}>
            Submit
          </Button>
          <Button variant="outlined" onClick={handleClear}>
            Clear
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default StudentForm;
