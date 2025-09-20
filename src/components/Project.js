import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

const Project = () => {
  return (
    <>
      {/* Navbar */}
      <AppBar position="static" >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', letterSpacing: 1 }}>
            TECHSPOT
          </Typography>
          <Box>
            <Button color="inherit">Trending</Button>
            <Button color="inherit">Login</Button>
            <Button
              color="inherit"
              variant="outlined"
              sx={{ ml: 2, color: 'white', borderColor: 'white' }}
            >
              Subscribe
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Article Section */}
     

      {/* Detailed Content */}
      <div style={{ padding: '20px', maxWidth: '900px', margin: 'auto', backgroundColor: '#fff', color: '#000' }}>
        <h1>
          Intel CEO calls China ties allegations "misinformation" after Trump demands resignation
        </h1>
        <h3>Lip-Bu Tan reaffirms commitment to US' chipmaking competitiveness</h3>
        <h5>By Daniel Sims August 8, 2025 at 5:21 PM | 32 comments</h5>

        {/* First image */}
        <img
          src="https://www.techspot.com/images2/news/bigimage/2025/08/2025-08-08-image-24-j_1100.webp"
          alt="Intel CEO news"
          style={{ maxWidth: '100%', borderRadius: '8px' }}
        />
         <br />
      <h4>
        Serving tech enthusiasts for over 25 years.
        TechSpot means tech analysis and advice you can trust.
      </h4>
      <br />
      <h3>
        A hot potato: Intel CEO Lip-Bu Tan has described recent suspicion about his past dealings
        with China as "misinformation," as the company works to resolve the matter with the Trump
        administration. The US government is targeting the chipmaker's boss during a prolonged
        crisis for the company, which is struggling to salvage its manufacturing business. </h3>
        <br />


          <h3>
        In a letter to Intel staff, Tan confirmed that the company is meeting with the Trump
        administration to address allegations about his ties to China. He also reaffirmed his
        commitment to strengthening the US position in the semiconductor industry. </h3>
        <br />
        <br />
           <h3>
        The controversy began when, citing national security concerns, US Republican Senator Tom
        Cotton questioned Intel's board of directors about Tan's large investments in Chinese chip
        companies and Cadence's violation of US export laws concerning China during his time as
        Cadence CEO. </h3>
        <br />
        <br />
           <h3>
        Cadence Design Systems recently pleaded guilty to knowingly exporting restricted electronic
        design automation tools and semiconductor intellectual property to China's National
        University of Defense Technology between 2015 and 2021. Tan led the company from 2008 to
        2021 and served as executive chairman until May 2023.
      </h3>



        <h4>
          Serving tech enthusiasts for over 25 years. TechSpot means tech analysis and advice you can trust.
        </h4>
        <h3>
          A hot potato: Intel CEO Lip-Bu Tan has described recent suspicion about his past dealings
          with China as "misinformation," as the company works to resolve the matter...
        </h3>
        
        {/* Second image */}
        <img
          src="https://www.techspot.com/images2/news/bigimage/2025/06/2025-06-21-image-7-j_1100.webp"
          alt="Intel CEO news"
          style={{ maxWidth: '100%', borderRadius: '8px' }}
        />
        <h3>
        Through his venture capital firm, Walden, Tan has also invested more than $200 million in
        advanced Chinese chipmakers. According to Reuters, none of these companies is on the US
        list of banned entities linked to China's military-industrial complex. Nonetheless,
        President Trump has called for Tan's immediate resignation.
      </h3>
      <br />
      <h3>
        In his letter, Tan stated that over a career spanning four decades, he has adhered to the
        highest legal and ethical standards while building relationships worldwide. He also
        emphasized Intel's critical position as the only American company manufacturing advanced
        chips, as the company competes with rivals from Taiwan and South Korea.
      </h3>
      <br />
      <h3>
         Related Stories <br />
        President Trump says Intel CEO Lip-Bu Tan must resign over reported China ties
        <br />
        Apple unveils new $100 billion US investment plan amid tariff pressure
        <br />
        Tan noted that he has lived in the United States for more than 40 years and is committed to
        the nation's security and economic strength. He was born in Malaysia and educated in
        Singapore and the US.
        <br />
        He took over Intel after the company forced Pat Gelsinger to resign following billions in
        losses. Intel's share price has fallen sharply in recent months, its credit rating has
        dropped to near junk status, and the future of its semiconductor manufacturing business is
        uncertain.
        <br />
        Although Tan has pledged to continue Gelsinger's investment in Intel's 18A and 14A process
        nodes, which are intended to compete with TSMC's 2-nanometer nodes, he may cancel one or
        both if they fail to attract clients.
      </h3>

        <h3>
          Through his venture capital firm, Walden, Tan has also invested more than $200 million...
        </h3>

        {/* Link */}
        <p style={{ marginTop: '20px' }}>
          <a
            href="https://www.techspot.com/news/109004-intel-ceo-calls-china-ties-allegations-misinformation-after.html"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0073e6', textDecoration: 'none', fontWeight: 'bold' }}
          >
            Read the full article on TechSpot
          </a>
        </p>
      </div>
    </>
  );
};

export default Project;
