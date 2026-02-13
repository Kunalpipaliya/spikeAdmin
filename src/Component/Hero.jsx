import Grid from '@mui/material/Grid'
import React from 'react'
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Button from '@mui/material/Button';
import AccordionUsage from './Accordion';
const Hero = () => {
    return (
        <>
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
            <Grid sx={{ color: "#fff", bgcolor: "#15263a", pt: 5, px: 5 }} container spacing={5}>
                <Grid size={4}>
                    <h1>Over 45,000 clients and counting.</h1>
                    <p>Pellentesque varius semper odio non pretium. Nullam sagittis neque orci, eu elementum enim.</p>
                    <a href="/">Request a Callback</a>
                </Grid>
                <Grid size={8} container spacing={2}>
                    <Grid container spacing={2}>
                        <Grid sx={{ p: 5 }} size={6}><h4 >Expert Advisor</h4 >
                            <p>Suspendisse vestibulum eu erat ac scelerisque.</p></Grid>
                        <Grid sx={{ p: 5 }} size={6}>
                            <h4 >Effective Support</h4 >
                            <p>Suspendisse vestibulum eu erat ac scelerisque.</p>
                        </Grid>
                        <Grid sx={{ p: 5 }} size={6}><h4 >Low Fees</h4 >
                            <p>Suspendisse vestibulum eu erat ac scelerisque.</p></Grid>
                        <Grid sx={{ p: 5 }} size={6}>
                            <h4 >Loan Facility</h4 >
                            <p>Suspendisse vestibulum eu erat ac scelerisque.</p>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
            <Grid sx={{ bgcolor: "#15263a", color: "#fff", px: 5, py: 3 }} container spacing={2}>
                <Grid size={3}>
                    <Button sx={{ px: 5, py: 2, textTransform: "capitalize" }} variant='contained'>Team Schedualing</Button>
                </Grid>
                <Grid size={3}>
                    <Button sx={{ px: 5, py: 2, textTransform: "capitalize", boxShadow: "0 5px 5px #000000b6" }} variant='text'>Payment</Button>
                </Grid>
                <Grid size={3}>
                    <Button sx={{ px: 5, py: 2, textTransform: "capitalize", boxShadow: "0 5px 5px #000000b6" }} variant='text'>Embedding</Button>
                </Grid>
                <Grid size={3}>
                    <Button sx={{ px: 5, py: 2, textTransform: "capitalize", boxShadow: "0 5px 5px #000000b6" }} variant='text'>Workflows</Button>
                </Grid>
            </Grid>
            <Grid container spacing={5} sx={{ px: 5, bgcolor: "#15263a" ,color:"#fff"}}>
                <Grid size={6}>
                    <img src="https://spike-nextjs-pro-dark.vercel.app/images/frontend-pages/homepage/accordian1.jpg" alt="" width={'100%'} className='rounded' />
                </Grid>
                <Grid size={6}>
                    <AccordionUsage/>
                </Grid>

            </Grid>
        </>
    )
}

export default Hero
