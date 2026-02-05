import Alert from '@mui/material/Alert'
import React from 'react'
import WhatshotIcon from '@mui/icons-material/Whatshot';
import AttractionsIcon from '@mui/icons-material/Attractions';
const Marquee = () => {
  return (
    <div className='px-5 py-5' style={{background:'#15263a'}}>
    <marquee behavior="" direction="left" scrollamount="5">
        <div className="d-flex gap-4">

        <Alert severity='error' icon={<WhatshotIcon/>} >Firebase</Alert>
        <Alert severity='warning' icon={<AttractionsIcon/>} >Matrial Ui</Alert>
        <Alert severity='error' icon={<WhatshotIcon/>} >50+ UI Component</Alert>
        <Alert severity='info' icon={<WhatshotIcon/>} >90+ Page Template</Alert>
        <Alert severity='success' icon={<WhatshotIcon/>} >6 Theme Colors</Alert>
        <Alert severity='primary' icon={<WhatshotIcon/>} >NextAuth</Alert>
        <Alert severity='error' icon={<WhatshotIcon/>} >Firebase</Alert>
        <Alert severity='warning' icon={<AttractionsIcon/>} >Matrial Ui</Alert>
        <Alert severity='error' icon={<WhatshotIcon/>} >50+ UI Component</Alert>
        <Alert severity='info' icon={<WhatshotIcon/>} >90+ Page Template</Alert>
        <Alert severity='success' icon={<WhatshotIcon/>} >6 Theme Colors</Alert>
        <Alert severity='primary' icon={<WhatshotIcon/>} >NextAuth</Alert>
        </div>
    </marquee>
    <marquee behavior="" direction="right" scrollamount="10" className="mt-2">
        <div className="d-flex gap-4">

        <Alert severity='error' icon={<WhatshotIcon/>} >Firebase</Alert>
        <Alert severity='warning' icon={<AttractionsIcon/>} >Matrial Ui</Alert>
        <Alert severity='error' icon={<WhatshotIcon/>} >50+ UI Component</Alert>
        <Alert severity='info' icon={<WhatshotIcon/>} >90+ Page Template</Alert>
        <Alert severity='success' icon={<WhatshotIcon/>} >6 Theme Colors</Alert>
        <Alert severity='primary' icon={<WhatshotIcon/>} >NextAuth</Alert>
        <Alert severity='error' icon={<WhatshotIcon/>} >Firebase</Alert>
        <Alert severity='warning' icon={<AttractionsIcon/>} >Matrial Ui</Alert>
        <Alert severity='error' icon={<WhatshotIcon/>} >50+ UI Component</Alert>
        <Alert severity='info' icon={<WhatshotIcon/>} >90+ Page Template</Alert>
        <Alert severity='success' icon={<WhatshotIcon/>} >6 Theme Colors</Alert>
        <Alert severity='primary' icon={<WhatshotIcon/>} >NextAuth</Alert>
        </div>
    </marquee>
    <marquee behavior="" direction="left" scrollamount="15" className="mt-2">
        <div className="d-flex gap-4">

        <Alert severity='warning' icon={<AttractionsIcon/>} >Matrial Ui</Alert>
        <Alert severity='info' icon={<WhatshotIcon/>} >90+ Page Template</Alert>
        <Alert severity='error' icon={<WhatshotIcon/>} >Firebase</Alert>
        <Alert severity='success' icon={<WhatshotIcon/>} >6 Theme Colors</Alert>
        <Alert severity='error' icon={<WhatshotIcon/>} >50+ UI Component</Alert>
        <Alert severity='error' icon={<WhatshotIcon/>} >Firebase</Alert>
        <Alert severity='primary' icon={<WhatshotIcon/>} >NextAuth</Alert>
        <Alert severity='warning' icon={<AttractionsIcon/>} >Matrial Ui</Alert>
        <Alert severity='error' icon={<WhatshotIcon/>} >50+ UI Component</Alert>
        <Alert severity='success' icon={<WhatshotIcon/>} >6 Theme Colors</Alert>
        <Alert severity='primary' icon={<WhatshotIcon/>} >NextAuth</Alert>
        <Alert severity='info' icon={<WhatshotIcon/>} >90+ Page Template</Alert>
        </div>
    </marquee>
    </div>
  )
}

export default Marquee
