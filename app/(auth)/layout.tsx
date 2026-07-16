import React from 'react'

const AuthLayout = ({
  children
}: {
  children: React.ReactNode
}) => {
  return (
    <div>Auth Layout is special only for blogs route or
      Nested Routes Inside the Blogs Directory

      {children}
    </div>
  )
}

export default AuthLayout