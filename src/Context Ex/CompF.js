import React from 'react'
import { UserConsumer } from './UserContext'

function CompF() {
    return (
        <>
        <UserConsumer>
            {
                username=>{
                  return <div>hello {username}</div>
                }
            }
        </UserConsumer>
        </>
    )
}

export default CompF
