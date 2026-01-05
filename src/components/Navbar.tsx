import React from 'react'
import dayjs from 'dayjs'
import { navIcons, navLinks } from '../constants'

type Props = {}

const Navbar = (props: Props) => {

  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo icon" />
        <p
        className='font-bold'>
          Ayaka's Portfolio
        </p>

        <ul>
          {navLinks.map((item)=>(
            <li key={item.id}>
              <p>
                {item.name}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <ul>
          {navIcons.map((icon)=>(
            <li key={icon.id}>
              <img src={icon.img} className='icon-hover' alt={`icon-${icon.id}`}/>
            </li>
          ))}
        </ul>

        <time>{dayjs().format("ddd MMM D h:mm A")}</time>
      </div>
    </nav>
  )
}

export default Navbar