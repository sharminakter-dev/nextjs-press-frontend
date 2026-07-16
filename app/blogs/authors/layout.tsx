import React from 'react'

const BlogsLayout = ({
  children
}: {
  children: React.ReactNode
}) => {
  return (
    <div> Author layout
      {children}
    </div>
  )
}

export default BlogsLayout