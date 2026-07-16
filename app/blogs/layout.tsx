import React from 'react'

const BlogsLayout = ({
  children
}: {
  children: React.ReactNode
}) => {
  return (
    <div>Blogs Layout is special only for blogs route or
      Nested Routes Inside the Blogs Directory

      {children}
    </div>
  )
}

export default BlogsLayout