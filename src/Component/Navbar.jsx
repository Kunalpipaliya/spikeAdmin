import React from 'react'
import Link from '@mui/material/Link'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
const Navbar = () => {
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center text-white px-5 py-3"  style={{background:"#253662"}} >
                
                <h1>Spike Admin</h1>
                
                <nav>
                    <ul className='d-flex gap-4' type="none">
                        <li>
                            <Link className='text-decoration-none text-white' href="/">Home</Link>
                        </li>
                        <li>
                            <Link className='text-decoration-none text-white' href="/about">About</Link>
                        </li>
                        <li>
                            <Link className='text-decoration-none text-white' href="/portfolio">Portfolio</Link>
                        </li>
                        <li>
                            <Link className='text-decoration-none text-white' href="/pricing">Pricing</Link>
                        </li>
                        <li>
                            <Link className='text-decoration-none text-white' href="/contact">Contact</Link>
                        </li>
                    </ul>
                </nav>
                <Button variant='contained' >Login</Button>
            </div>
        </div>
    )
}

export default Navbar
