import React from 'react'
const withAuth = (WrappedCompnent) =>{
    return function AuthComponent(props) {
        const isLoggedIn = props.isLoggedIn;
        if(!isLoggedIn) {
            return <h2>Please Login to continue. </h2>
            
        }
        return <WrappedCompnent {...AuthComponent.props} />
    }
}

//Simple Component
const Dashboard = () => <h2>Welcome to Dashboard</h2>

//Enhance component to HOC
const ProtectDashboard = withAuth(Dashboard)

const Example2 = () => {
  return (
    <div>
        <ProtectDashboard isLoggedIn={true} />
    </div>
  )
}

export default Example2