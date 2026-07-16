import React from 'react'

const MYServerComponent = async() => {

    const posts = await fetch("https://jsonplaceholder.typicode.com/posts")
    
    const postData = await posts.json();

  return (
    <div>MYServerComonent</div>
  )
}

export default MYServerComponent