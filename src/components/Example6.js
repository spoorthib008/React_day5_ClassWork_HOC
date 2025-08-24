import React, { useEffect, useState } from 'react'

const withData = (url) => (WrappedComponent) => {
    return function DataComponent(props) {
        const [data, setData] = useState(null)
        const [loading, setLoading] = useState(true)
        const [error, setError] = useState(null)

        useEffect(() => {
            setLoading(true)
            setError(null)
            
            fetch(url)
                .then(res => {
                    if (!res.ok) {
                        throw new Error('Failed to fetch data')
                    }
                    return res.json()
                })
                .then(data => {
                    setData(data)
                    setLoading(false)
                })
                .catch(error => {
                    setError(error.message)
                    setLoading(false)
                })
        }, [url])

        if (loading) return <h3>Loading data...</h3>
        if (error) return <h3>Error: {error}</h3>
        if (!data) return <h3>No data available</h3>
        
        return <WrappedComponent {...props} data={data} />
    }
}

const PostList = ({ data }) => (
    <ul>{data.map((post) => <li key={post.id}>{post.title}</li>)}</ul>
)

const PostListWithData = withData('https://jsonplaceholder.typicode.com/posts')(PostList)

const Example6 = () => {
  return (
    <div>
        <PostListWithData />
    </div>
  )
}

export default Example6