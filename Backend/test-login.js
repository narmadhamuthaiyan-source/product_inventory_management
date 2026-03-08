async function testLogin() {
  try {
    const response = await fetch('http://localhost:4000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
      })
    });
    console.log('Status:', response.status);
    if (response.ok) {
      const data = await response.json();
      console.log('Data:', data);
    } else {
      const text = await response.text();
      console.log('Error:', text);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

testLogin();