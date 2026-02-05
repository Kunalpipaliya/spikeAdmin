import Grid from '@mui/material/Grid'
import React from 'react'
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Button from '@mui/material/Button';
const Hero = () => {
    return (
        <div style={{ background: "#253662", width: "97vw", overflow: 'hidden' }} className='px-5'>
            <Grid container spacing={2} className={'align-items-center'}>
                <Grid size={6} >
                    <h1 className='text-white' style={{ fontSize: "60px" }}>A feature-packed dashboard built for developer's needs.</h1>
                    <div className="d-flex justify-content-between align-items-center">

                    <AvatarGroup max={4}>
                        <Avatar alt="Remy Sharp" src="https://spike-nextjs-pro-dark.vercel.app/images/profile/user-1.jpg" />
                        <Avatar alt="Travis Howard" src="https://spike-nextjs-pro-dark.vercel.app/images/profile/user-2.jpg" />
                        <Avatar alt="Cindy Baker" src="https://spike-nextjs-pro-dark.vercel.app/images/profile/user-3.jpg" />
                       
                    </AvatarGroup>
                    <h6 className='text-white'>52,589+ developers & agencies using our templates</h6>
                    </div>
                <Button variant='contained' className='mt-5'>Login</Button>

                </Grid>
                <Grid size={6}>
                    <img src="https://spike-nextjs-pro-dark.vercel.app/images/frontend-pages/homepage/banner-right.png" alt="" />
                </Grid>
            </Grid>
        </div>
    )
}

export default Hero
