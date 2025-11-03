import React from 'react'
import { UserContext,ChannelContext } from '../App'

function ComponentF() {
    return (
      <div>
        <UserContext.Consumer>
            {
                user => {
                    return <ChannelContext>
                        {
                            Channel =>{
                                return   <div>User context value {user} {Channel}</div>
                            }
                        }
                    </ChannelContext>
                }
            }
        </UserContext.Consumer>
      </div>
    )
}

export default ComponentF
