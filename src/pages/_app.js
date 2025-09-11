// // pages/_app.js
// import Layout from '../components/Layout';
// import '../styles/globals.css';
// import { createTheme, ThemeProvider } from '@mui/material/styles';

// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#0d47a1', // A shade of blue
//     },
//     secondary: {
//       main: '#ff6f00', // A shade of orange
//     },
//   },
// });


// function MyApp({ Component, pageProps }) {
//   return (
//     <ThemeProvider theme={theme}>
//       <Layout>
//         <Component {...pageProps} />
//       </Layout>
//     </ThemeProvider>
//   );
// }

// export default MyApp;


// pages/_app.js

import Layout from '../components/Layout';
import '../styles/globals.css';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AuthProvider } from '../context/AuthContext';
import Head from 'next/head';

const theme = createTheme({
  palette: {
    primary: {
      main: '#0d47a1',
    },
    secondary: {
      main: '#ff6f00',
    },
  },
});

function MyApp({ Component, pageProps }) {
  return (
   <>
      <Head>
        <title>Startup Challenge 2025 - Driven by Blockchain & Web3 innovation</title>
        <meta name="description" content="Startup Challenge for Blockchain & Web3 Innovation by MeitY and C-DAC" />
        <link rel="icon" href="/logo-3.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/logo-3.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/logo-3.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo-3.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <ThemeProvider theme={theme}>
        <AuthProvider>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </AuthProvider>
      </ThemeProvider>
    </>
  );
}

export default MyApp;
