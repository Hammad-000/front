import React from 'react'
import Login from '../login/page'
import Link from 'next/link'

function Logout() {
  return (
    <div>

<Link href="/login" className="hover:text-blue-500">
        < Login/>
          </Link>

    </div>
  )
}

export default Logout