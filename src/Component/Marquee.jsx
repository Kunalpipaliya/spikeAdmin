import React from 'react';
import { Box, Typography, Container, Alert } from '@mui/material';
import { keyframes } from '@mui/system';

// 1. Define the Infinite Scroll Animation
const scroll = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const Marquee = () => {
  const logos = ["Google", "Microsoft", "Amazon", "Netflix", "Apple", "Meta"];
  const colors=["primary","secondary","success","info","error","warning"]

  return (
    <Box sx={{ py: 5, overflow: 'hidden', bgcolor: 'background.default' }}>
      <Typography variant="h6" textAlign="center" sx={{ mb: 4, fontWeight: 'bold', color: 'text.secondary' }}>
        TRUSTED BY INDUSTRY LEADERS
      </Typography>

      {/* Main Container */}
      <Box
        sx={{
          display: 'flex',
          width: 'max-content', // Important: Ensures the container is as wide as the content
          animation: `${scroll} 20s linear infinite`, // Adjust time (20s) for speed
          '&:hover': { animationPlayState: 'paused' }, // Interaction: pause on hover
        }}
      >
        {/* Render the logos twice for a seamless loop */}
        {[...logos, ...logos].map((logo, index) => (
          <Alert
            severity='warning'
            key={index}
            sx={{
              mx: 4,
              fontSize: '1.5rem',
              fontWeight: 800,
              letterSpacing: 2,
              whiteSpace: 'nowrap',
              // Add a slight "glass" or "grayscale" effect common in Spike
            
              
            }}
          >
            {logo}
          </Alert>
        ))}
      </Box>
    </Box>
  );
};

export default Marquee;