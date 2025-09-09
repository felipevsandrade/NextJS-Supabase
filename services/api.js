import axios from 'axios';

export const api  = axios.create({
    baseURL: 'https://tkvnphzxuomyrowyauvd.supabase.co/rest/v1',
    headers: {
        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRrdm5waHp4dW9teXJvd3lhdXZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTczNzg1MDMsImV4cCI6MjA3Mjk1NDUwM30.S8KAS5x7iOLVhn4HLKiANlEwoGJeAsniKdnSvnCdfEw",
        authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRrdm5waHp4dW9teXJvd3lhdXZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTczNzg1MDMsImV4cCI6MjA3Mjk1NDUwM30.S8KAS5x7iOLVhn4HLKiANlEwoGJeAsniKdnSvnCdfEw"
    }
})