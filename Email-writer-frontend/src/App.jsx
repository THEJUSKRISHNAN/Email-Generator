import { useState } from 'react';
import './App.css'
import axios from 'axios';
import { Box, Button, CircularProgress, Container, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';


function App() {

  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [loading, setLoading] = useState(false);
  const [generateReply, setGenerateReply] = useState('')

  const handleSubmit = async () => {
    setLoading(true)
    try {
        const response = await axios.post("http://localhost:8080/api/email/generate",{
          emailContent,
          tone
        });
        setGenerateReply(typeof response.data === 'string' ?
          response.data : JSON.stringify(response.data)
        );
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false)
    }

  };



  return (



    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant='h3' gutterBottom>
        Email Replay Generator
      </Typography>

      <Box sx={{ mx: 3 }}>
        <TextField fullWidth multiline rows={6} variant='outlined'
          label="Original Email Content" value={emailContent || ''}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{ mb: 2 }}
        />

        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel id="demo-simple-select-label">Tone (Optional)</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={tone || ''}
            label="Age"
            onChange={(e) => setTone(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="Professional">Professional</MenuItem>
            <MenuItem value="Casual">Casual</MenuItem>
            <MenuItem value="Friendly">Friendly</MenuItem>
          </Select>
        </FormControl>


        <Button variant='contained'
          sx = {{mb:2}}
          onClick={handleSubmit}
          disabled={!emailContent || loading}>
          {loading ? <CircularProgress size={24} /> : "Generate Reply"}

        </Button>

      </Box>

      <Box sx={{ mx: 3 }}>
        <TextField fullWidth multiline rows={6} variant='outlined'
           value={generateReply || ''}
          inputProps={{readonly: true}}
          sx={{ mb: 2 }}
        />
      </Box>


      <Button 
       sx={{ mx: 3 }}
        variant='outlined'
        onClick={() => navigator.clipboard.write(generateReply)}>
          Copy to Clipboard
      </Button> 

    </Container>


  )
}

export default App
