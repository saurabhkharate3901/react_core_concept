import React from 'react'
import { useContext } from 'react'
import { ChannelContext, UserContext } from '../App'


function UseContext3() {

    const user = useContext(UserContext)
    const channel = useContext(ChannelContext)
    
    return (
        <>
          {user} {channel}
        </>
    )
}

export default UseContext3
