import { Box, Grid, Typography } from '@mui/material'
import React from 'react'
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
const Footer = () => {
    return (
        <div>
            <Box sx={{ px: 5, py: 4, color: "#fff", bgcolor: "#334456" }}>
                <Grid container spacing={2}>
                    <Grid size={3}>
                        <Typography variant='h5'>
                            Application
                        </Typography>

                        <Typography sx={{ my: 2 }}>Kanban</Typography>
                        <Typography sx={{ my: 2 }}>Invoice List</Typography>
                        <Typography sx={{ my: 2 }}>eCommerce</Typography>
                        <Typography sx={{ my: 2 }}>Chat</Typography>
                        <Typography sx={{ my: 2 }}>Tickets</Typography>
                    </Grid>
                    <Grid size={3}>
                        <Typography variant='h5'>
                            Forms
                        </Typography>

                        <Typography sx={{ my: 2 }}>Form Layout</Typography>
                        <Typography sx={{ my: 2 }}>Form Horizontal</Typography>
                        <Typography sx={{ my: 2 }}>Form Wizard</Typography>
                        <Typography sx={{ my: 2 }}>Form Validation</Typography>
                        <Typography sx={{ my: 2 }}>TipTap Editor</Typography>
                        <Typography sx={{ my: 2 }}>BLog</Typography>
                    </Grid>
                    <Grid size={3}>
                        <Typography variant='h5'>
                            Tables
                        </Typography>

                        <Typography sx={{ my: 2 }}>Basic Table</Typography>
                        <Typography sx={{ my: 2 }}>Fixed Header</Typography>
                        <Typography sx={{ my: 2 }}>Pagination Table</Typography>
                        <Typography sx={{ my: 2 }}>React Dense Table</Typography>
                        <Typography sx={{ my: 2 }}>Row Selection Table</Typography>
                        <Typography sx={{ my: 2 }}>Drag n Drop Table</Typography>
                    </Grid>
                    <Grid size={3}>
                        <Typography variant='h5'>
                            Follow us
                        </Typography>
                        <div className="d-flex gap-3 mt-3">

                        <FacebookRoundedIcon/>
                        <TwitterIcon/>
                        <InstagramIcon/>
                        </div>

                    </Grid>
                </Grid>
            </Box>
        </div>
    )
}

export default Footer
