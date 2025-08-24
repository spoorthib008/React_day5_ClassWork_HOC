import React from 'react'

const withTheme = (WrappedComponent) => {
    return function ThemeComponent(props) {
        const theme = "dark";
        return <WrappedComponent {...props} theme={theme} />
    }
}

const Button = ({theme}) => (
    <button style={{
        background: theme === 'dark' ? 'black' : 'white', 
        color: theme === 'dark' ? 'white' : 'black',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    }}>
        Themed Button
    </button>
)

const ThemedButton = withTheme(Button)

const Example5 = () => {
  return (
    <div>
        <ThemedButton />
    </div>
  )
}

export default Example5