import Grid from '@mui/material/Grid'
import React from 'react'
const Team = () => {
    let teamDetails = [
        {
            profile: "https://spike-nextjs-pro-dark.vercel.app/images/frontend-pages/homepage/user1.jpg",
            name: "Alex Martinez",
            designation: "CEO & Co-Founder"
        },
        {
            profile: "https://spike-nextjs-pro-dark.vercel.app/images/frontend-pages/homepage/user2.jpg",
            name: "Jordan Nguyen",
            designation: "CTO & Co-Founder"
        },
        {
            profile: "https://spike-nextjs-pro-dark.vercel.app/images/frontend-pages/homepage/user3.jpg",
            name: "Taylor Roberts",
            designation: "Product Manager"
        },
        {
            profile: "https://spike-nextjs-pro-dark.vercel.app/images/frontend-pages/homepage/user4.jpg",
            name: "Morgan Patel",
            designation: "Lead Developer"
        }
    ]
    return (
        <div className='px-5 py-5' style={{ background: "#253662" }}>
            <div className="d-flex justify-content-between mb-3">

                <h1 className='text-white'>Meet our team</h1>
                <small className='text-white' style={{width:"350px"}}>Our robust analytics offer rich insights into the information buyers want, informing where teams</small>
            </div>
            <Grid container spacing={2} sx={{ margin: "auto" }}>
                {
                    teamDetails.map((members, index) => {
                        return (
                            <>
                                <Grid size={3}>
                                    <img src={members.profile} alt="" width={'100%'} className='rounded-4' />
                                    <p className='text-white'>{members.name}</p>
                                    <p className='text-white'>{members.designation}</p>
                                </Grid>
                            </>
                        )
                    })
                }
            </Grid>
        </div>
    )
}

export default Team
